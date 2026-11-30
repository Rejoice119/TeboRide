package com.teboride.api.fare;

import java.math.BigDecimal;

/** An immutable snapshot of one server-owned, effective fare matrix row. */
public record FareRule(
        BigDecimal baseFare,
        BigDecimal perKm,
        BigDecimal perMinute,
        BigDecimal minimumFare,
        BigDecimal bookingFee,
        BigDecimal surgeMultiplier,
        String currency) {}
