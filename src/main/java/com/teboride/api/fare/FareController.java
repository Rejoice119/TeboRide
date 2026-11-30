package com.teboride.api.fare;

import java.math.BigDecimal;
import java.time.Instant;
import jakarta.validation.Valid;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Validated
@RestController
@RequestMapping("/api/v1/fares")
public class FareController {
    private final JdbcTemplate jdbc;

    public FareController(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @PostMapping("/motorcycle")
    public MotorcycleQuoteResponse motorcycleQuote(@Valid @RequestBody MotorcycleQuoteRequest request) {
        var rule = jdbc.queryForMap("""
                SELECT base_fare_xaf, per_km_xaf, second_passenger_surcharge_percent, umbrella_surcharge_xaf
                FROM motorcycle_fare_rules
                WHERE active = TRUE AND min_engine_cc <= ? AND max_engine_cc >= ?
                  AND effective_from <= UTC_TIMESTAMP(6) AND (effective_to IS NULL OR effective_to > UTC_TIMESTAMP(6))
                ORDER BY effective_from DESC LIMIT 1
                """, request.engineSizeCc(), request.engineSizeCc());
        BigDecimal distanceFare = request.distanceKm().multiply(BigDecimal.valueOf(((Number) rule.get("per_km_xaf")).longValue()));
        if (request.passengerCount() == 2) {
            BigDecimal surcharge = new BigDecimal(rule.get("second_passenger_surcharge_percent").toString())
                    .movePointLeft(2).add(BigDecimal.ONE);
            distanceFare = distanceFare.multiply(surcharge);
        }
        BigDecimal total = BigDecimal.valueOf(((Number) rule.get("base_fare_xaf")).longValue()).add(distanceFare);
        if (request.umbrellaRequested()) total = total.add(BigDecimal.valueOf(((Number) rule.get("umbrella_surcharge_xaf")).longValue()));
        long fare = total.setScale(0, java.math.RoundingMode.HALF_UP).longValueExact();
        return new MotorcycleQuoteResponse(fare, "XAF", request.passengerCount(), request.umbrellaRequested(), request.distanceKm(), Instant.now());
    }

    @PostMapping("/car")
    public CarQuoteResponse carQuote(@Valid @RequestBody CarQuoteRequest request) {
        var rule = jdbc.queryForMap("""
                SELECT base_fare_xaf, per_km_xaf FROM car_fare_rules
                WHERE active = TRUE AND comfort_tier = ? AND min_seats <= ? AND max_seats >= ?
                  AND effective_from <= UTC_TIMESTAMP(6) AND (effective_to IS NULL OR effective_to > UTC_TIMESTAMP(6))
                ORDER BY effective_from DESC LIMIT 1
                """, request.comfortTier(), request.seatCount(), request.seatCount());
        BigDecimal total = BigDecimal.valueOf(((Number) rule.get("base_fare_xaf")).longValue())
                .add(request.distanceKm().multiply(BigDecimal.valueOf(((Number) rule.get("per_km_xaf")).longValue())));
        return new CarQuoteResponse(total.setScale(0, java.math.RoundingMode.HALF_UP).longValueExact(), "XAF", request.comfortTier(), request.distanceKm());
    }

    public record MotorcycleQuoteRequest(@NotNull @DecimalMin("0.1") @DecimalMax("500") BigDecimal distanceKm,
            @NotNull @Min(1) @Max(2) Integer passengerCount, @NotNull Boolean umbrellaRequested,
            @NotNull @Min(50) @Max(3000) Integer engineSizeCc) {}
    public record MotorcycleQuoteResponse(long amountXaf, String currency, int passengerCount,
            boolean umbrellaRequested, BigDecimal distanceKm, Instant quotedAt) {}
    public record CarQuoteRequest(@NotNull @DecimalMin("0.1") @DecimalMax("500") BigDecimal distanceKm,
            @NotNull @Min(2) @Max(12) Integer seatCount, @NotNull CarComfortTier comfortTier) {}
    public record CarQuoteResponse(long amountXaf, String currency, CarComfortTier comfortTier, BigDecimal distanceKm) {}
    public enum CarComfortTier { BASIC, COMFORT, PREMIUM }
}
