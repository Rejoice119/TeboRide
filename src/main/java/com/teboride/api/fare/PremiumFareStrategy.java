package com.teboride.api.fare;

import org.springframework.stereotype.Component;

@Component
public class PremiumFareStrategy implements FareStrategy {
    @Override public ServiceClass serviceClass() { return ServiceClass.PREMIUM; }
}
