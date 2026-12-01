package com.teboride.api.identity;

import java.util.Optional;

public interface FaceVerificationService {
    record Match(String subjectId, float similarity, String status) {}
    record Verification(Optional<Match> match, String referenceId) {}
    Verification verifyDriver(byte[] image);
    Verification compareDriverImages(byte[] idReference, byte[] liveSelfie);
    Verification checkPassenger(byte[] image);
    String indexFace(String subjectId, byte[] image);
}
