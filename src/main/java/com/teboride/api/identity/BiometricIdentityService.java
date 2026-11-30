package com.teboride.api.identity;

import java.nio.ByteBuffer;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import software.amazon.awssdk.core.SdkBytes;
import software.amazon.awssdk.services.rekognition.RekognitionClient;
import software.amazon.awssdk.services.rekognition.model.Attribute;
import software.amazon.awssdk.services.rekognition.model.DeleteFacesRequest;
import software.amazon.awssdk.services.rekognition.model.Image;
import software.amazon.awssdk.services.rekognition.model.IndexFacesRequest;
import software.amazon.awssdk.services.rekognition.model.QualityFilter;
import software.amazon.awssdk.services.rekognition.model.SearchFacesByImageRequest;

@Service
public class BiometricIdentityService {
    private final RekognitionClient rekognition;
    private final JdbcTemplate jdbc;
    private final String collectionId;

    public BiometricIdentityService(RekognitionClient rekognition, JdbcTemplate jdbc,
            @Value("${teboride.aws.rekognition-collection:teboride-identities}") String collectionId) {
        this.rekognition = rekognition;
        this.jdbc = jdbc;
        this.collectionId = collectionId;
    }

    @Transactional
    public IdentityResult register(String role, String fullName, String phoneNumber,
                                   String licenseNumber, byte[] imageBytes) {
        if (!role.equals("RIDER") && !role.equals("DRIVER")) throw new IllegalArgumentException("Role must be RIDER or DRIVER");
        if (role.equals("DRIVER") && (licenseNumber == null || licenseNumber.isBlank())) {
            throw new IllegalArgumentException("A driver license number is required for driver registration");
        }
        Image image = Image.builder().bytes(SdkBytes.fromByteArray(imageBytes)).build();
        try {
            var search = rekognition.searchFacesByImage(SearchFacesByImageRequest.builder()
                    .collectionId(collectionId).image(image).faceMatchThreshold(95.0f).maxFaces(1).build());
            if (!search.faceMatches().isEmpty()) {
                throw new ResponseStatusException(HttpStatus.CONFLICT,
                        "Identity already exists. Contact support if you believe this is an error.");
            }
        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (RuntimeException exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Identity verification is temporarily unavailable", exception);
        }

        String externalId = role + "_" + UUID.randomUUID();
        String faceId;
        try {
            var indexed = rekognition.indexFaces(IndexFacesRequest.builder()
                    .collectionId(collectionId).image(image).externalImageId(externalId)
                    .maxFaces(1).qualityFilter(QualityFilter.AUTO).detectionAttributes(Attribute.DEFAULT)
                    .build());
            if (indexed.faceRecords().size() != 1) {
                throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,
                        "Please submit a clear image containing one face");
            }
            faceId = indexed.faceRecords().get(0).face().faceId();
        } catch (ResponseStatusException exception) {
            throw exception;
        } catch (RuntimeException exception) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Identity verification is temporarily unavailable", exception);
        }

        UUID userId = UUID.randomUUID();
        try {
            jdbc.update("INSERT INTO users (id, phone_e164, display_name, role) VALUES (?, ?, ?, ?)",
                    uuidBytes(userId), phoneNumber, fullName, role);
            if (role.equals("RIDER")) {
                jdbc.update("INSERT INTO passenger_integrity (user_id, aws_face_id) VALUES (?, ?)", uuidBytes(userId), faceId);
            } else {
                jdbc.update("INSERT INTO driver_profiles (user_id, license_number, aws_face_id) VALUES (?, ?, ?)",
                        uuidBytes(userId), licenseNumber, faceId);
            }
            return new IdentityResult(userId.toString(), role, "PENDING_VERIFICATION");
        } catch (DataIntegrityViolationException exception) {
            try {
                rekognition.deleteFaces(DeleteFacesRequest.builder().collectionId(collectionId).faceIds(faceId).build());
            } catch (RuntimeException ignored) { /* A stale vector is harmless to service availability and can be pruned by ops. */ }
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "An account already uses this phone number or driver license", exception);
        }
    }

    private static byte[] uuidBytes(UUID uuid) {
        return ByteBuffer.allocate(16).putLong(uuid.getMostSignificantBits()).putLong(uuid.getLeastSignificantBits()).array();
    }

    public record IdentityResult(String userId, String role, String verificationStatus) {}
}
