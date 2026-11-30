package com.teboride.api.fare;

import java.math.BigDecimal;

/** Fare classes can override calculation policy without branching in the API layer. */
public interface FareStrategy {
    ServiceClass serviceClass();

    default FareQuote calculate(FareRule rule, BigDecimal distanceKm, BigDecimal durationMinutes) {
        BigDecimal metered = rule.baseFare()
                .add(rule.perKm().multiply(distanceKm))
                .add(rule.perMinute().multiply(durationMinutes))
                .multiply(rule.surgeMultiplier())
                .add(rule.bookingFee());
        BigDecimal total = metered.max(rule.minimumFare()).setScale(2, java.math.RoundingMode.HALF_UP);
        return new FareQuote(total, rule.currency(), serviceClass());
    }
}
