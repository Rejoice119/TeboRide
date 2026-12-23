package com.teboride.api.identity;

import java.util.Optional;

public interface FaceVerificationService {
    record Match(String subjectId, float similarity, String status) {}

    record Verification(Optional<Match> match, String referenceId, String failureReason) {
        public Verification(Optional<Match> match, String referenceId) { this(match, referenceId, null); }
    }

    Verification verifyDriver(byte[] image);

    Verification compareDriverImages(byte[] idReference, byte[] liveSelfie);

    default Verification compareDriverImages(byte[] idReference, byte[] liveSelfie, String fullName, String documentNumber) {
        return new Verification(Optional.empty(), "This face provider does not support document OCR and liveness verification.",
                "Identity verification is unavailable for this environment. Please contact support.");
    }

    Verification checkPassenger(String passengerId, byte[] image);

    default Verification checkPassenger(byte[] image) {
        return checkPassenger("temp_" + java.util.UUID.randomUUID(), image);
    }

    String indexFace(String subjectId, byte[] image);
}
