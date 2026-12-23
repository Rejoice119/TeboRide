package com.teboride.api.identity;

import java.io.IOException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/auth")
@CrossOrigin(origins = "${teboride.frontend-origin:http://localhost:5173}")
public class BiometricController {
    private static final long MAX_IMAGE_BYTES = 5L * 1024 * 1024;
    private final BiometricIdentityService identityService;

    public BiometricController(BiometricIdentityService identityService) {
        this.identityService = identityService;
    }

    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public BiometricIdentityService.BiometricRegistrationResult register(
            @RequestParam String role, @RequestParam String fullName, @RequestParam String phoneNumber,
            @RequestParam(required = false) String licenseNumber, @RequestParam String documentNumber,
            @RequestParam String password, @RequestParam String quickPin,
            @RequestParam("id_card") MultipartFile idCard, @RequestParam("selfie") MultipartFile selfie) {
        validateImage(idCard, "id_card"); validateImage(selfie, "selfie");
        try {
            return identityService.registerVerified(role, fullName, phoneNumber, licenseNumber, documentNumber,
                    password, quickPin, idCard.getBytes(), selfie.getBytes());
        } catch (IOException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Could not read uploaded registration images", exception);
        }
    }

    @PostMapping(value = "/verify-biometrics", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public BiometricIdentityService.DriverFaceResult verifyBiometrics(
            @RequestParam("id_card") MultipartFile idCard,
            @RequestParam("selfie") MultipartFile selfie) {
        validateImage(idCard, "id_card");
        validateImage(selfie, "selfie");
        try {
            return identityService.verifyDriverIdentity(idCard.getBytes(), selfie.getBytes());
        } catch (IOException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Could not read uploaded verification images", exception);
        }
    }

    @PostMapping(value = "/change-pin", consumes = MediaType.APPLICATION_JSON_VALUE)
    public java.util.Map<String, String> changePin(@org.springframework.web.bind.annotation.RequestBody PinChange request) {
        identityService.changeQuickPin(request.phoneNumber(), request.password(), request.newPin());
        return java.util.Map.of("status", "PIN_UPDATED");
    }

    public record PinChange(String phoneNumber, String password, String newPin) {}

    private void validateImage(MultipartFile image, String field) {
        if (image == null || image.isEmpty() || image.getSize() > MAX_IMAGE_BYTES) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, field + " must be between 1 byte and 5 MB");
        }
        String type = image.getContentType();
        if (type == null || !(type.equals("image/jpeg") || type.equals("image/png"))) {
            throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Upload a JPEG or PNG image for " + field);
        }
    }
}
