package com.teboride.api.security;

import java.math.BigDecimal;
import org.springframework.stereotype.Service;

/** Prevents clients from substituting a price for the server-calculated quote. */
@Service
public class QuoteIntegrityService {
    public void requireUnmodifiedQuote(BigDecimal serverQuote, BigDecimal submittedQuote) {
        if (serverQuote == null || submittedQuote == null ||
                serverQuote.compareTo(submittedQuote) != 0) {
            throw new QuoteMismatchException("Submitted fare does not match the active server quote");
        }
    }

    public static final class QuoteMismatchException extends RuntimeException {
        public QuoteMismatchException(String message) { super(message); }
    }
}
