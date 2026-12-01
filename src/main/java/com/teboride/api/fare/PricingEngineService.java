package com.teboride.api.fare;

import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.math.RoundingMode;

@Service
public class PricingEngineService {
    public enum Vehicle { CAR, MOTO }
    public enum CarTier { STANDARD, PREMIUM, VIP }
    public enum MotoTier { STANDARD, HEAVY_DUTY }
    public record Quote(int amountXaf, String currency) {}
    public Quote quoteCar(BigDecimal distanceKm, int baseXaf, int perKmXaf, CarTier tier) {
        BigDecimal multiplier = switch (tier) { case STANDARD -> BigDecimal.ONE; case PREMIUM -> new BigDecimal("1.35"); case VIP -> new BigDecimal("1.8"); };
        return new Quote(BigDecimal.valueOf(baseXaf).add(distanceKm.multiply(BigDecimal.valueOf(perKmXaf)))
            .multiply(multiplier).setScale(0, RoundingMode.HALF_UP).intValueExact(), "XAF");
    }
    public Quote quoteMoto(BigDecimal distanceKm, int baseXaf, int perKmXaf, int passengers,
                           MotoTier tier, boolean heavyRain, boolean umbrellaCanopy) {
        if (passengers < 1 || passengers > 2) throw new IllegalArgumentException("Moto passenger count must be 1 or 2");
        if (heavyRain && passengers == 2 && tier != MotoTier.HEAVY_DUTY)
            throw new IllegalArgumentException("Two-passenger moto bookings require a heavy-duty bike during heavy rain");
        BigDecimal distance = distanceKm.multiply(BigDecimal.valueOf(perKmXaf));
        if (passengers == 2) distance = distance.multiply(new BigDecimal("1.40"));
        int canopyBonus = umbrellaCanopy ? 100 : 0;
        return new Quote(BigDecimal.valueOf(baseXaf).add(distance).add(BigDecimal.valueOf(canopyBonus))
            .setScale(0, RoundingMode.HALF_UP).intValueExact(), "XAF");
    }
}
