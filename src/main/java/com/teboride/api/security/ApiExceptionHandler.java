package com.teboride.api.security;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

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
}
