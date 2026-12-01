package com.teboride.api.trip;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.security.SecureRandom;
import java.time.Instant;
import java.sql.Timestamp;
import java.util.UUID;

@Service
public class TripStateMachineService {
    private final JdbcTemplate jdbc;
    private final PasswordEncoder encoder;
    private final SecureRandom random = new SecureRandom();
    public TripStateMachineService(JdbcTemplate jdbc, PasswordEncoder encoder) { this.jdbc = jdbc; this.encoder = encoder; }
    @Transactional public String arrive(UUID tripId) {
        String pin = "%04d".formatted(random.nextInt(10_000));
        int updated = jdbc.update("UPDATE trips SET status='ARRIVED', verification_pin_hash=?, pin_expires_at=? WHERE id=UUID_TO_BIN(?) AND status='ACCEPTED'",
            encoder.encode(pin), Timestamp.from(Instant.now().plusSeconds(600)), tripId.toString());
        if (updated != 1) throw new IllegalStateException("Trip is not accepted");
        return pin;
    }
    @Transactional public void start(UUID tripId, String pin) {
        var rows = jdbc.query("SELECT verification_pin_hash,pin_expires_at FROM trips WHERE id=UUID_TO_BIN(?) AND status='ARRIVED' FOR UPDATE",
            (rs,n) -> new Object[]{rs.getString(1),rs.getTimestamp(2)}, tripId.toString());
        if (rows.isEmpty() || rows.get(0)[1] == null || ((java.sql.Timestamp) rows.get(0)[1]).toInstant().isBefore(Instant.now())
            || !encoder.matches(pin, (String) rows.get(0)[0])) throw new IllegalArgumentException("Invalid or expired trip PIN");
        jdbc.update("UPDATE trips SET status='IN_PROGRESS',verification_pin_hash=NULL,pin_expires_at=NULL WHERE id=UUID_TO_BIN(?)", tripId.toString());
    }
    @Transactional public void accept(UUID tripId, UUID driverId) {
        if (jdbc.update("UPDATE trips SET status='ACCEPTED',accepted_at=UTC_TIMESTAMP(),driver_id=UUID_TO_BIN(?) WHERE id=UUID_TO_BIN(?) AND status='REQUESTED'", driverId.toString(), tripId.toString()) != 1)
            throw new IllegalStateException("Trip is no longer available");
        jdbc.update("UPDATE driver_profiles SET is_available=FALSE WHERE user_id=UUID_TO_BIN(?)", driverId.toString());
    }
    @Transactional public void cancel(UUID tripId, UUID passengerId) {
        var rows=jdbc.query("SELECT status,TIMESTAMPDIFF(SECOND,accepted_at,UTC_TIMESTAMP()) FROM trips WHERE id=UUID_TO_BIN(?) AND rider_id=UUID_TO_BIN(?) FOR UPDATE",
            (rs,n)->new Object[]{rs.getString(1),rs.getObject(2,Integer.class)},tripId.toString(),passengerId.toString());
        if(rows.isEmpty() || !"ACCEPTED".equals(rows.get(0)[0])) throw new IllegalStateException("Trip cannot be cancelled");
        jdbc.update("UPDATE trips SET status='CANCELLED' WHERE id=UUID_TO_BIN(?)",tripId.toString());
        Integer acceptedSeconds=(Integer)rows.get(0)[1];
        if(acceptedSeconds!=null && acceptedSeconds>180) jdbc.update("UPDATE passenger_integrity SET trust_score=GREATEST(0,trust_score-20),cancellation_strikes=cancellation_strikes+1 WHERE user_id=UUID_TO_BIN(?)",passengerId.toString());
    }
}



