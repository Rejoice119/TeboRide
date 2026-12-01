from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from deepface import DeepFace
from pathlib import Path
import base64, tempfile

app = FastAPI(title="TeboRide development face verification")
blocked_dir = Path("/data/blocked")
known_dir = Path("/data/known")

class FaceRequest(BaseModel):
    subject_id: str = ""
    image_base64: str

def image_file(raw: str):
    try: data = base64.b64decode(raw, validate=True)
    except Exception as exc: raise HTTPException(400, "Invalid image payload") from exc
    f = tempfile.NamedTemporaryFile(suffix=".jpg", delete=False)
    f.write(data); f.close()
    return f.name

def search(image: str, folder: Path):
    if not folder.exists(): return None
    try:
        hits = DeepFace.find(img_path=image, db_path=str(folder), model_name="VGG-Face", enforce_detection=True, silent=True)
        frame = hits[0] if isinstance(hits, list) and hits else hits
        if frame is None or frame.empty: return None
        row = frame.iloc[0]
        return {"match_id": Path(row["identity"]).parent.name, "similarity": max(0, 100 * (1 - float(row.get("distance", 1))))}
    except ValueError: return None
    except Exception as exc: raise HTTPException(422, f"Face analysis failed: {exc}") from exc

def save(image: str, subject: str, folder: Path):
    target=folder / subject
    target.mkdir(parents=True, exist_ok=True)
    (target / "selfie.jpg").write_bytes(Path(image).read_bytes())
    return subject

@app.post("/compare")
def compare(req: FaceRequest):
    image=image_file(req.image_base64)
    result=search(image, known_dir)
    return {"match_id": result["match_id"] if result and result["similarity"] >= 85 else None,
            "similarity": result["similarity"] if result else 0, "status":"VERIFIED"}

@app.post("/search-blocked")
def search_blocked(req: FaceRequest):
    image=image_file(req.image_base64)
    result=search(image, blocked_dir)
    return {"match_id": result["match_id"] if result and result["similarity"] >= 95 else None,
            "similarity": result["similarity"] if result else 0, "status":"BLOCKED"}

@app.post("/index")
def index(req: FaceRequest):
    if not req.subject_id: raise HTTPException(400, "subject_id is required")
    image=image_file(req.image_base64)
    try: DeepFace.represent(img_path=image, model_name="VGG-Face", enforce_detection=True)
    except Exception as exc: raise HTTPException(422, "A detectable face is required") from exc
    save(image, req.subject_id, known_dir)
    return {"reference_id":req.subject_id}
