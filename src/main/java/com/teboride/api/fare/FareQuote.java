package com.teboride.api.fare;

import java.math.BigDecimal;

public record FareQuote(BigDecimal amount, String currency, ServiceClass serviceClass) {}
