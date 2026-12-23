package com.teboride.api.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.rekognition.RekognitionClient;

@Configuration
@Profile("prod")
public class AwsConfig {
    @Bean(destroyMethod = "close")
    RekognitionClient rekognitionClient(@Value("${teboride.aws.region:eu-west-1}") String region) {
        return RekognitionClient.builder().region(Region.of(region)).build();
    }
}
