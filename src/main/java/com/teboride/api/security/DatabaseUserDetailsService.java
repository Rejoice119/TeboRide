package com.teboride.api.security;

import java.util.List;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class DatabaseUserDetailsService implements UserDetailsService {
    private final JdbcTemplate jdbc;

    public DatabaseUserDetailsService(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override
    public UserDetails loadUserByUsername(String phoneNumber) throws UsernameNotFoundException {
        List<UserDetails> matches = jdbc.query(
                "SELECT phone_e164,password_hash,role,status FROM users WHERE phone_e164 = ?",
                (rs, row) -> User.withUsername(rs.getString("phone_e164"))
                        .password(rs.getString("password_hash") == null ? "{noop}!disabled" : rs.getString("password_hash"))
                        .authorities(rs.getString("role"))
                        .disabled("SUSPENDED".equals(rs.getString("status")))
                        .build(), phoneNumber);
        if (matches.isEmpty()) throw new UsernameNotFoundException("Account not found");
        return matches.get(0);
    }
}
