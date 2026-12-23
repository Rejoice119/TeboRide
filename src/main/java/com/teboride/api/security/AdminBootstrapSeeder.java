package com.teboride.api.security;

import java.nio.ByteBuffer;
import java.util.UUID;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminBootstrapSeeder implements CommandLineRunner {
    private final JdbcTemplate jdbc;
    private final PasswordEncoder encoder;
    private final String phone;
    private final String password;
    private final String displayName;

    public AdminBootstrapSeeder(JdbcTemplate jdbc, PasswordEncoder encoder,
            @Value("${teboride.admin.bootstrap-phone:}") String phone,
            @Value("${teboride.admin.bootstrap-password:}") String password,
            @Value("${teboride.admin.bootstrap-name:TeboRide Administrator}") String displayName) {
        this.jdbc = jdbc; this.encoder = encoder; this.phone = phone; this.password = password; this.displayName = displayName;
    }

    @Override
    public void run(String... args) {
        Integer admins = jdbc.queryForObject("SELECT COUNT(*) FROM users WHERE role = 'ROLE_ADMIN'", Integer.class);
        if (admins != null && admins > 0) return;
        if (phone.isBlank() || password.isBlank()) {
            System.err.println("No admin account exists. Set ADMIN_BOOTSTRAP_PHONE and ADMIN_BOOTSTRAP_PASSWORD to seed the first admin.");
            return;
        }
        UUID id = UUID.randomUUID();
        jdbc.update("INSERT INTO users (id,phone_e164,display_name,role,status,password_hash,quick_pin_hash) VALUES (?,?,?,'ROLE_ADMIN','ACTIVE',?,NULL)",
                ByteBuffer.allocate(16).putLong(id.getMostSignificantBits()).putLong(id.getLeastSignificantBits()).array(),
                phone, displayName, encoder.encode(password));
        System.out.println("Seeded TeboRide Super Admin account for " + phone + ".");
    }
}
