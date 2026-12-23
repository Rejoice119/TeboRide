package com.teboride.api.identity;

import java.nio.ByteBuffer;
import java.util.UUID;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class BiometricIdentityService {
    private final FaceVerificationService faceVerificationService;
    private final JdbcTemplate jdbc;
    private final PasswordEncoder passwordEncoder;

    public BiometricIdentityService(FaceVerificationService faceVerificationService, JdbcTemplate jdbc, PasswordEncoder passwordEncoder) {
        this.faceVerificationService = faceVerificationService;
        this.jdbc = jdbc;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public BiometricRegistrationResult registerVerified(String role, String fullName, String phoneNumber, String licenseNumber,
                                          String documentNumber, String password, String quickPin,
                                          byte[] idCard, byte[] selfie) {
        if (!role.equals("RIDER") && !role.equals("DRIVER")) throw new IllegalArgumentException("Role must be RIDER or DRIVER");
        if (fullName == null || fullName.isBlank() || fullName.length() > 120) throw new IllegalArgumentException("Enter the name shown on your identity document");
        if (documentNumber == null || documentNumber.isBlank()) throw new IllegalArgumentException("Identity document number is required");
        if (password == null || password.length() < 8 || password.length() > 72) throw new IllegalArgumentException("Password must be 8-72 characters");
        if (quickPin == null || !quickPin.matches("[0-9]{4}")) throw new IllegalArgumentException("Quick access PIN must contain exactly 4 digits");
        if (role.equals("DRIVER") && (licenseNumber == null || licenseNumber.isBlank())) throw new IllegalArgumentException("A driver license number is required");
        var identity = faceVerificationService.compareDriverImages(idCard, selfie, fullName, documentNumber);
        if (identity.match().isEmpty()) throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY,
                identity.failureReason() != null ? identity.failureReason() : "Identity verification failed. Check the document and selfie, then try again.");
        UUID userId = UUID.randomUUID();
        String externalId = role + "_" + userId;
        var duplicate = faceVerificationService.checkPassenger(externalId, selfie);
        if (duplicate.match().isPresent()) throw new ResponseStatusException(HttpStatus.CONFLICT, "An account already exists for this face");
        try {
            byte[] id = uuidBytes(userId);
            jdbc.update("INSERT INTO users (id, phone_e164, display_name, role, status, password_hash, quick_pin_hash) VALUES (?, ?, ?, ?, 'ACTIVE', ?, ?)",
                    id, phoneNumber, fullName, role, passwordEncoder.encode(password), passwordEncoder.encode(quickPin));
            String faceId = duplicate.referenceId();
            if (role.equals("RIDER")) jdbc.update("INSERT INTO passenger_integrity (user_id, aws_face_id) VALUES (?, ?)", id, faceId);
            else jdbc.update("INSERT INTO driver_profiles (user_id, license_number, aws_face_id, verification_status) VALUES (?, ?, ?, 'VERIFIED')", id, licenseNumber, faceId);
            return new BiometricRegistrationResult(userId.toString(), role, "ACTIVE", identity.match().orElseThrow().similarity());
        } catch (DataIntegrityViolationException exception) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "An account already uses this phone number, license, or face", exception);
        }
    }

    @Transactional
    public void changeQuickPin(String phoneNumber, String password, String newPin) {
        if (newPin == null || !newPin.matches("[0-9]{4}")) throw new IllegalArgumentException("Quick access PIN must contain exactly 4 digits");
        var hashes = jdbc.query("SELECT password_hash FROM users WHERE phone_e164 = ?", (rs, row) -> rs.getString(1), phoneNumber);
        if (hashes.isEmpty() || hashes.get(0) == null || !passwordEncoder.matches(password, hashes.get(0)))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Phone number or password is incorrect");
        jdbc.update("UPDATE users SET quick_pin_hash = ? WHERE phone_e164 = ?", passwordEncoder.encode(newPin), phoneNumber);
    }

    public DriverFaceResult verifyDriverIdentity(byte[] idCardBytes, byte[] selfieBytes) {
        var verification = faceVerificationService.compareDriverImages(idCardBytes, selfieBytes);
        boolean verified = verification.match().isPresent();
        float confidence = verification.match().map(FaceVerificationService.Match::similarity).orElse(0.0f);
        String status = verification.match().map(FaceVerificationService.Match::status).orElse("MISMATCH");
        return new DriverFaceResult(verified, confidence, status, verification.referenceId());
    }

    @Transactional
    public IdentityResult register(String role, String fullName, String phoneNumber,
                                   String licenseNumber, byte[] imageBytes) {
        if (!role.equals("RIDER") && !role.equals("DRIVER")) {
            throw new IllegalArgumentException("Role must be RIDER or DRIVER");
        }
        if (role.equals("DRIVER") && (licenseNumber == null || licenseNumber.isBlank())) {
            throw new IllegalArgumentException("A driver license number is required for driver registration");
        }

        UUID userId = UUID.randomUUID();
        String externalId = role + "_" + userId;

        var check = faceVerificationService.checkPassenger(externalId, imageBytes);
        if (check.match().isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "Identity already exists. Contact support if you believe this is an error.");
        }

        String faceId = (check.referenceId() != null && !check.referenceId().isBlank())
                ? check.referenceId()
                : faceVerificationService.indexFace(externalId, imageBytes);

        try {
            jdbc.update("INSERT INTO users (id, phone_e164, display_name, role) VALUES (?, ?, ?, ?)",
                    uuidBytes(userId), phoneNumber, fullName, role);
            if (role.equals("RIDER")) {
                jdbc.update("INSERT INTO passenger_integrity (user_id, aws_face_id) VALUES (?, ?)",
                        uuidBytes(userId), faceId);
            } else {
                jdbc.update("INSERT INTO driver_profiles (user_id, license_number, aws_face_id) VALUES (?, ?, ?)",
                        uuidBytes(userId), licenseNumber, faceId);
            }
            return new IdentityResult(userId.toString(), role, "PENDING_VERIFICATION");
        } catch (DataIntegrityViolationException exception) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "An account already uses this phone number or driver license", exception);
        }
    }

    private static byte[] uuidBytes(UUID uuid) {
        return ByteBuffer.allocate(16)
                .putLong(uuid.getMostSignificantBits())
                .putLong(uuid.getLeastSignificantBits())
                .array();
    }

    public record IdentityResult(String userId, String role, String verificationStatus) {}
    public record BiometricRegistrationResult(String userId, String role, String verificationStatus, float confidenceScore) {}

    public record DriverFaceResult(boolean verified, float confidenceScore, String status, String details) {}
}
