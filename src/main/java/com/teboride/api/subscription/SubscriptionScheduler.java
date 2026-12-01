package com.teboride.api.subscription;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class SubscriptionScheduler {
    private final JdbcTemplate jdbc;
    public SubscriptionScheduler(JdbcTemplate jdbc) { this.jdbc=jdbc; }
    @Scheduled(cron="0 10 0 * * *", zone="Africa/Douala")
    @Transactional public void updateExpiredSubscriptions() {
        jdbc.update("UPDATE subscriptions SET status='SUSPENDED',grace_started_at=UTC_TIMESTAMP() WHERE status='ACTIVE' AND end_date < UTC_DATE()");
        jdbc.update("UPDATE drivers d JOIN subscriptions s ON s.driver_id=d.user_id SET d.account_status='SUSPENDED' WHERE s.status='SUSPENDED' AND s.grace_started_at >= UTC_DATE()-INTERVAL 3 DAY");
        jdbc.update("UPDATE subscriptions SET status='EXPIRED' WHERE status='SUSPENDED' AND grace_started_at < UTC_DATE()-INTERVAL 3 DAY");
        jdbc.update("UPDATE drivers d JOIN subscriptions s ON s.driver_id=d.user_id SET d.account_status='EXPIRED' WHERE s.status='EXPIRED'");
    }
}
