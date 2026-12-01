package com.teboride.api.identity;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import java.util.Base64;
import java.util.Map;
import java.util.Optional;

@Service
@Profile("dev")
public class DevFaceVerificationService implements FaceVerificationService {
    private final RestClient client;
    public DevFaceVerificationService(@Value("${teboride.face-dev-url:http://localhost:8001}") String url) {
        client = RestClient.builder().baseUrl(url).build();
    }
    private Verification call(String path, String subject, byte[] image) {
        try {
            Map<?, ?> response = client.post().uri(path).contentType(MediaType.APPLICATION_JSON)
                .body(Map.of("subject_id", subject == null ? "" : subject,
                    "image_base64", Base64.getEncoder().encodeToString(image)))
                .retrieve().body(Map.class);
            if (response == null) throw new IllegalStateException("Empty face service response");
            Object id = response.get("match_id");
            Number similarity = response.get("similarity") instanceof Number n ? n : 0;
            Object status = response.get("status");
            Object reference = response.get("reference_id");
            Optional<Match> match = id == null ? Optional.empty() : Optional.of(new Match(id.toString(), similarity.floatValue(), status == null ? "UNKNOWN" : status.toString()));
            return new Verification(match, reference == null ? "" : reference.toString());
        } catch (RestClientException e) { throw new IllegalStateException("Development face service unavailable", e); }
    }
    public Verification verifyDriver(byte[] image) { return call("/compare", null, image); }
    public Verification compareDriverImages(byte[] idReference, byte[] liveSelfie) { return call("/compare", null, liveSelfie); }
    public Verification checkPassenger(byte[] image) { return call("/search-blocked", null, image); }
    public String indexFace(String subjectId, byte[] image) { return call("/index", subjectId, image).referenceId(); }
}
