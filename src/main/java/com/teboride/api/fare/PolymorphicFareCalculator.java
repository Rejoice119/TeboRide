package com.teboride.api.fare;

import java.math.BigDecimal;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class PolymorphicFareCalculator {
    private final Map<ServiceClass, FareStrategy> strategies = new EnumMap<>(ServiceClass.class);

    public PolymorphicFareCalculator(List<FareStrategy> fareStrategies) {
        fareStrategies.forEach(strategy -> strategies.put(strategy.serviceClass(), strategy));
    }

    public FareQuote quote(ServiceClass serviceClass, FareRule activeRule,
                           BigDecimal distanceKm, BigDecimal durationMinutes) {
        if (distanceKm.signum() < 0 || durationMinutes.signum() < 0) {
            throw new IllegalArgumentException("Distance and duration must be non-negative");
        }
        FareStrategy strategy = strategies.get(serviceClass);
        if (strategy == null) throw new IllegalArgumentException("Unsupported service class: " + serviceClass);
        return strategy.calculate(activeRule, distanceKm, durationMinutes);
    }
}
