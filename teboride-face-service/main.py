import os
import re
import shutil
import tempfile
from pathlib import Path

from deepface import DeepFace
from deepface.modules.exceptions import SpoofDetected
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
import pytesseract
from PIL import Image

MODEL_NAME = "Facenet512"
if os.environ.get("TESSERACT_CMD"):
    pytesseract.pytesseract.tesseract_cmd = os.environ["TESSERACT_CMD"]
BASE_DIR = Path(__file__).resolve().parent
PASSENGER_DB_DIR = BASE_DIR / "passenger_faces_db"
IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png"}
SAFE_ID_PATTERN = re.compile(r"^[A-Za-z0-9_-]{1,100}$")

app = FastAPI(
    title="TeboRide Local Face Authentication Microservice",
    description="Local DeepFace Facenet512 verification service for TeboRide @Profile('dev')",
    version="1.0.0",
)


@app.on_event("startup")
def preload_facenet512_model() -> None:
    PASSENGER_DB_DIR.mkdir(parents=True, exist_ok=True)
    DeepFace.build_model(MODEL_NAME)
    DeepFace.build_model("Fasnet", task="spoofing")


@app.get("/health")
def health() -> dict:
    return {"status": "UP", "model": MODEL_NAME}


def _save_upload_to_temp(upload: UploadFile) -> Path:
    suffix = Path(upload.filename or "upload.jpg").suffix.lower()
    if suffix not in IMAGE_EXTENSIONS:
        suffix = ".jpg"

    data = upload.file.read()
    if not data:
        raise HTTPException(status_code=400, detail="Uploaded image file is empty.")

    tmp = tempfile.NamedTemporaryFile(suffix=suffix, delete=False)
    try:
        tmp.write(data)
        tmp.flush()
        return Path(tmp.name)
    finally:
        tmp.close()


def _cleanup_files(*paths: Path | None) -> None:
    for path in paths:
        if path and path.exists():
            try:
                path.unlink()
            except OSError:
                pass


def _compute_confidence(distance: float, threshold: float, verified: bool) -> float:
    if threshold <= 0:
        return 100.0 if verified else 0.0
    # Normalize cosine/euclidean distance into a readable 0-100 confidence score
    if distance <= threshold:
        score = 50.0 + 50.0 * (1.0 - (distance / threshold))
    else:
        score = max(0.0, 50.0 * (1.0 - ((distance - threshold) / threshold)))
    return round(min(100.0, max(0.0, score)), 2)


def _clear_deepface_pkl_cache() -> None:
    for pkl_file in PASSENGER_DB_DIR.glob("*.pkl"):
        try:
            pkl_file.unlink()
        except OSError:
            pass


def _has_existing_passenger_faces() -> bool:
    return any(
        p.is_file() and p.suffix.lower() in IMAGE_EXTENSIONS
        for p in PASSENGER_DB_DIR.iterdir()
    )


def _normalise_text(value: str) -> str:
    return re.sub(r"[^a-z0-9]", "", value.casefold())


def _read_document_text(image_path: Path) -> str:
    try:
        return pytesseract.image_to_string(Image.open(image_path), lang="eng+fra")
    except pytesseract.TesseractNotFoundError as exc:
        raise HTTPException(status_code=503, detail="Tesseract OCR is not installed. Install Tesseract OCR and ensure tesseract.exe is on PATH.") from exc
    except pytesseract.TesseractError as exc:
        raise HTTPException(status_code=422, detail="Could not read the ID document. Use a sharp, well-lit, straight-on photo.") from exc


@app.post("/api/face/verify-driver")
def verify_driver(
    id_card: UploadFile = File(...),
    selfie: UploadFile = File(...),
    full_name: str = Form(...),
    document_number: str = Form(...),
) -> dict:
    id_temp: Path | None = None
    selfie_temp: Path | None = None
    try:
        id_temp = _save_upload_to_temp(id_card)
        selfie_temp = _save_upload_to_temp(selfie)

        document_text = _read_document_text(id_temp)
        normalized_document = _normalise_text(document_text)
        name_tokens = [_normalise_text(part) for part in full_name.split() if len(_normalise_text(part)) >= 2]
        document_name_match = bool(name_tokens) and all(token in normalized_document for token in name_tokens)
        normalized_number = _normalise_text(document_number)
        document_number_match = bool(normalized_number) and normalized_number in normalized_document

        # Run anti-spoofing only on the live selfie. The portrait printed on an ID is expected to be a photo.
        selfie_faces = DeepFace.extract_faces(
            img_path=str(selfie_temp), enforce_detection=True, anti_spoofing=True,
        )
        liveness_verified = bool(selfie_faces) and all(face.get("is_real", False) for face in selfie_faces)
        if not liveness_verified:
            raise HTTPException(status_code=422, detail="The selfie appears to show a screen or printed photo. Take a live selfie and try again.")

        result = DeepFace.verify(
            img1_path=str(id_temp),
            img2_path=str(selfie_temp),
            model_name=MODEL_NAME,
            enforce_detection=True,
            anti_spoofing=False,
        )

        verified = bool(result.get("verified", False)) and document_name_match and document_number_match
        distance = float(result.get("distance", 1.0))
        threshold = float(result.get("threshold", 0.30))
        confidence_score = (
            round(float(result["confidence"]), 2)
            if isinstance(result.get("confidence"), (int, float))
            else _compute_confidence(distance, threshold, verified)
        )

        return {
            "verified": verified,
            "confidence_score": confidence_score,
            "distance": round(distance, 6),
            "threshold": round(threshold, 6),
            "liveness_verified": liveness_verified,
            "document_name_match": document_name_match,
            "document_number_match": document_number_match,
            "document_text": document_text[:1200],
        }
    except HTTPException:
        raise
    except SpoofDetected as exc:
        raise HTTPException(status_code=422, detail="The selfie appears to show a screen or printed photo. Take a live selfie and try again.") from exc
    except ValueError as exc:
        raise HTTPException(
            status_code=422,
            detail=f"Face detection failed. Please ensure both the ID card and live selfie show a clear, well-lit face. ({exc})",
        ) from exc
    except Exception as exc:
        if "spoof" in type(exc).__name__.casefold() or "spoof" in str(exc).casefold():
            raise HTTPException(status_code=422, detail="The selfie appears to show a screen or printed photo. Take a live selfie and try again.") from exc
        raise HTTPException(status_code=422, detail=f"Unable to process identity images: {exc}") from exc
    finally:
        _cleanup_files(id_temp, selfie_temp)


@app.post("/api/face/check-passenger")
def check_passenger(
    passenger_id: str = Form(...),
    selfie: UploadFile = File(...),
) -> dict:
    clean_id = passenger_id.strip()
    if not SAFE_ID_PATTERN.match(clean_id):
        raise HTTPException(
            status_code=400,
            detail="Invalid passenger_id. Use 1-100 alphanumeric, underscore, or hyphen characters.",
        )

    PASSENGER_DB_DIR.mkdir(parents=True, exist_ok=True)
    selfie_temp: Path | None = None

    try:
        selfie_temp = _save_upload_to_temp(selfie)

        # Ensure the uploaded selfie contains a detectable face first
        DeepFace.represent(
            img_path=str(selfie_temp),
            model_name=MODEL_NAME,
            enforce_detection=True,
        )

        if _has_existing_passenger_faces():
            dfs = DeepFace.find(
                img_path=str(selfie_temp),
                db_path=str(PASSENGER_DB_DIR),
                model_name=MODEL_NAME,
                enforce_detection=True,
                silent=True,
            )
            frame = dfs[0] if isinstance(dfs, list) and dfs else dfs
            if frame is not None and not frame.empty:
                top_match = frame.iloc[0]
                matched_id = Path(str(top_match["identity"])).stem
                distance = float(top_match.get("distance", 0.0))
                threshold = float(top_match.get("threshold", 0.30))
                confidence_score = (
                    round(float(top_match["confidence"]), 2)
                    if "confidence" in top_match and isinstance(top_match["confidence"], (int, float))
                    else _compute_confidence(distance, threshold, True)
                )
                return {
                    "duplicate_found": True,
                    "face_id": matched_id,
                    "confidence_score": confidence_score,
                    "distance": round(distance, 6),
                    "threshold": round(threshold, 6),
                }

        destination = PASSENGER_DB_DIR / f"{clean_id}.jpg"
        shutil.copyfile(selfie_temp, destination)
        _clear_deepface_pkl_cache()

        return {
            "duplicate_found": False,
            "face_id": clean_id,
        }
    except HTTPException:
        raise
    except ValueError as exc:
        raise HTTPException(
            status_code=422,
            detail=f"No clear face detected in selfie. Please retake the photo in good lighting. ({exc})",
        ) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=422,
            detail=f"Unable to process passenger face check: {exc}",
        ) from exc
    finally:
        _cleanup_files(selfie_temp)


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=False)
