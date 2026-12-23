package com.teboride.api.identity;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.time.Duration;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.client.MultipartBodyBuilder;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

@Service
@Profile("dev")
public class LocalOpenSourceFaceService implements FaceVerificationService {

    private final RestClient restClient;
    private final ObjectMapper objectMapper;

    public LocalOpenSourceFaceService(
            RestClient.Builder restClientBuilder,
            ObjectMapper objectMapper,
            @Value("${teboride.face-service.base-url:http://localhost:8001}") String baseUrl,
            @Value("${teboride.face-service.connect-timeout-seconds:10}") long connectTimeoutSeconds,
            @Value("${teboride.face-service.read-timeout-seconds:120}") long readTimeoutSeconds) {
        SimpleClientHttpRequestFactory requestFactory = new SimpleClientHttpRequestFactory();
        requestFactory.setConnectTimeout(Duration.ofSeconds(connectTimeoutSeconds));
        requestFactory.setReadTimeout(Duration.ofSeconds(readTimeoutSeconds));

        this.restClient = restClientBuilder
                .baseUrl(baseUrl)
                .requestFactory(requestFactory)
                .build();
        this.objectMapper = objectMapper;
    }

    @Override
    public Verification verifyDriver(byte[] image) {
        return new Verification(Optional.empty(), "Provide both ID card and live selfie images for driver verification.");
    }

    @Override
    public Verification compareDriverImages(byte[] idReference, byte[] liveSelfie) {
        return compareDriverImages(idReference, liveSelfie, "", "");
    }

    @Override
    public Verification compareDriverImages(byte[] idReference, byte[] liveSelfie, String fullName, String documentNumber) {
        MultipartBodyBuilder bodyBuilder = new MultipartBodyBuilder();
        bodyBuilder.part("id_card", asImageResource(idReference, "id_card.jpg"))
                .contentType(MediaType.IMAGE_JPEG);
        bodyBuilder.part("full_name", fullName == null ? "" : fullName);
        bodyBuilder.part("document_number", documentNumber == null ? "" : documentNumber);
        bodyBuilder.part("selfie", asImageResource(liveSelfie, "selfie.jpg"))
                .contentType(MediaType.IMAGE_JPEG);

        try {
            Map<?, ?> response = restClient.post()
                    .uri("/api/face/verify-driver")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(bodyBuilder.build())
                    .retrieve()
                    .body(Map.class);

            if (response == null) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Empty response from local face verification service");
            }

            boolean faceMatched = Boolean.TRUE.equals(response.get("verified"));
            boolean live = Boolean.TRUE.equals(response.get("liveness_verified"));
            boolean nameMatched = Boolean.TRUE.equals(response.get("document_name_match"));
            boolean numberMatched = Boolean.TRUE.equals(response.get("document_number_match"));
            boolean verified = faceMatched && live && nameMatched && numberMatched;
            float confidence = response.get("confidence_score") instanceof Number n ? n.floatValue() : 0.0f;
            String distance = response.get("distance") != null ? response.get("distance").toString() : "n/a";

            Optional<Match> match = verified
                    ? Optional.of(new Match("driver-id-match", confidence, "VERIFIED"))
                    : Optional.empty();
            String failure = null;
            if (!live) failure = "The selfie liveness check failed. Capture a new live selfie directly in the browser; do not use a screenshot or printed photo.";
            else if (!nameMatched) failure = "The name could not be matched to the ID. Enter the name exactly as printed and use a sharp, well-lit, straight-on document photo.";
            else if (!numberMatched) failure = "The ID/passport number could not be read or did not match. Check the number and retake a clearer document photo.";
            else if (!faceMatched) failure = "The selfie face did not match the face on the ID. Retake both images in good lighting with the full face visible.";
            return new Verification(match, "distance=" + distance, failure);
        } catch (HttpStatusCodeException ex) {
            throw mapRemoteValidationError(ex);
        } catch (RestClientException ex) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Local DeepFace service is unavailable on port 8001. Start it with start_face_service.bat.",
                    ex);
        }
    }

    @Override
    public Verification checkPassenger(String passengerId, byte[] image) {
        MultipartBodyBuilder bodyBuilder = new MultipartBodyBuilder();
        bodyBuilder.part("passenger_id", passengerId);
        bodyBuilder.part("selfie", asImageResource(image, "selfie.jpg"))
                .contentType(MediaType.IMAGE_JPEG);

        try {
            Map<?, ?> response = restClient.post()
                    .uri("/api/face/check-passenger")
                    .contentType(MediaType.MULTIPART_FORM_DATA)
                    .body(bodyBuilder.build())
                    .retrieve()
                    .body(Map.class);

            if (response == null) {
                throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Empty response from local face verification service");
            }

            boolean duplicateFound = Boolean.TRUE.equals(response.get("duplicate_found"));
            String faceId = response.get("face_id") != null ? response.get("face_id").toString() : passengerId;
            float confidence = response.get("confidence_score") instanceof Number n ? n.floatValue() : 0.0f;

            Optional<Match> match = duplicateFound
                    ? Optional.of(new Match(faceId, confidence, "DUPLICATE_FOUND"))
                    : Optional.empty();
            return new Verification(match, faceId);
        } catch (HttpStatusCodeException ex) {
            throw mapRemoteValidationError(ex);
        } catch (RestClientException ex) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Local DeepFace service is unavailable on port 8001. Start it with start_face_service.bat.",
                    ex);
        }
    }

    @Override
    public String indexFace(String subjectId, byte[] image) {
        Verification result = checkPassenger(subjectId, image);
        return result.referenceId();
    }

    private ResponseStatusException mapRemoteValidationError(HttpStatusCodeException ex) {
        String detail = extractDetail(ex.getResponseBodyAsString());
        HttpStatus status = ex.getStatusCode().value() == 400
                ? HttpStatus.BAD_REQUEST
                : HttpStatus.UNPROCESSABLE_ENTITY;
        return new ResponseStatusException(status, detail, ex);
    }

    private String extractDetail(String body) {
        if (body == null || body.isBlank()) {
            return "No clear face detected in the submitted photo. Please retake the photo in good lighting.";
        }
        try {
            JsonNode node = objectMapper.readTree(body);
            if (node.hasNonNull("detail")) {
                return node.get("detail").asText();
            }
        } catch (Exception ignored) {
            // Fall back to a friendly validation message if payload is not JSON
        }
        return "Face verification failed: please upload a clear, unobstructed face photo.";
    }

    private ByteArrayResource asImageResource(byte[] bytes, String filename) {
        return new ByteArrayResource(bytes) {
            @Override
            public String getFilename() {
                return filename;
            }
        };
    }
}
