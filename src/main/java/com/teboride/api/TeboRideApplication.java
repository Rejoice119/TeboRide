package com.teboride.api;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class TeboRideApplication {
    public static void main(String[] args) { SpringApplication.run(TeboRideApplication.class, args); }
}
