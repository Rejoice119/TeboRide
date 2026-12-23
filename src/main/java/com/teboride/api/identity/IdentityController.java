package com.teboride.api.identity;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.io.IOException;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Validated
@RestController
@RequestMapping("/api/v1/identity")
public class IdentityController {
    private static final long MAX_IMAGE_BYTES = 5L * 1024 * 1024;
    private final BiometricIdentityService identityService;

    public IdentityController(BiometricIdentityService identityService) {
        this.identityService = identityService;
    }

    @PostMapping(value = "/register", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public BiometricIdentityService.IdentityResult register(
            @RequestParam @Pattern(regexp = "RIDER|DRIVER") String role,
            @RequestParam @NotBlank @Size(max = 100) String fullName,
            @RequestParam @Pattern(regexp = "\\+[1-9][0-9]{7,14}") String phoneNumber,
            @RequestParam(required = false) @Size(max = 80) String licenseNumber,
            @RequestParam MultipartFile image) {
        validateImage(image, "image");
        try {
            return identityService.register(role, fullName, phoneNumber, licenseNumber, image.getBytes());
        } catch (IOException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Could not read uploaded image", exception);
        }
    }

    @PostMapping(value = "/verify-driver", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public BiometricIdentityService.DriverFaceResult verifyDriver(
            @RequestParam MultipartFile idCard,
            @RequestParam MultipartFile selfie) {
        validateImage(idCard, "idCard");
        validateImage(selfie, "selfie");
        try {
            return identityService.verifyDriverIdentity(idCard.getBytes(), selfie.getBytes());
        } catch (IOException exception) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Could not read uploaded verification images", exception);
        }
    }

    private void validateImage(MultipartFile image, String fieldName) {
        if (image == null || image.isEmpty() || image.getSize() > MAX_IMAGE_BYTES) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, fieldName + " must be between 1 byte and 5 MB");
        }
        String contentType = image.getContentType();
        if (contentType == null || !(contentType.equals("image/jpeg") || contentType.equals("image/png"))) {
            throw new ResponseStatusException(HttpStatus.UNSUPPORTED_MEDIA_TYPE, "Upload a JPEG or PNG image for " + fieldName);
        }
    }
}
