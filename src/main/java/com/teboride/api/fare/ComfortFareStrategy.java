package com.teboride.api.fare;

import org.springframework.stereotype.Component;

@Component
public class ComfortFareStrategy implements FareStrategy {
    @Override public ServiceClass serviceClass() { return ServiceClass.COMFORT; }
}
