package com.teboride.api.security;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.MissingServletRequestParameterException;
import org.springframework.web.multipart.support.MissingServletRequestPartException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;

@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(QuoteIntegrityService.QuoteMismatchException.class)
    @ResponseStatus(HttpStatus.CONFLICT)
    public Map<String, String> quoteMismatch(RuntimeException exception) {
        return Map.of("code", "QUOTE_MISMATCH", "message", exception.getMessage());
    }

    @ExceptionHandler(IllegalArgumentException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> invalidRequest(IllegalArgumentException exception) {
        return Map.of("code", "INVALID_REQUEST", "message", exception.getMessage());
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> responseStatusException(ResponseStatusException exception) {
        String message = exception.getReason() != null ? exception.getReason() : "Request could not be processed";
        return ResponseEntity.status(exception.getStatusCode())
                .body(Map.of("code", exception.getStatusCode().toString(), "message", message));
    }

    @ExceptionHandler(MissingServletRequestParameterException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> missingParameter(MissingServletRequestParameterException exception) {
        return Map.of("code", "MISSING_FIELD", "message", "Required field is missing: " + exception.getParameterName());
    }

    @ExceptionHandler(MissingServletRequestPartException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public Map<String, String> missingFile(MissingServletRequestPartException exception) {
        return Map.of("code", "MISSING_FILE", "message", "Required image is missing: " + exception.getRequestPartName());
    }

    @ExceptionHandler(MaxUploadSizeExceededException.class)
    @ResponseStatus(HttpStatus.PAYLOAD_TOO_LARGE)
    public Map<String, String> uploadTooLarge() {
        return Map.of("code", "IMAGE_TOO_LARGE", "message", "Image is too large. Please upload a JPEG or PNG image up to 5 MB.");
    }
}
