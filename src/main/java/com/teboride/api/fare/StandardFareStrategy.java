package com.teboride.api.fare;

import org.springframework.stereotype.Component;

@Component
public class StandardFareStrategy implements FareStrategy {
    @Override public ServiceClass serviceClass() { return ServiceClass.STANDARD; }
}
