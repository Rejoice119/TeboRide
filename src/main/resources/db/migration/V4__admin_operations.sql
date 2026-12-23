-- Normalize persisted role names while accepting legacy values during the migration.
ALTER TABLE users MODIFY role ENUM('RIDER','DRIVER','ADMIN','ROLE_ADMIN','ROLE_DRIVER','ROLE_PASSENGER') NOT NULL;
UPDATE users SET role = CASE role
  WHEN 'RIDER' THEN 'ROLE_PASSENGER'
  WHEN 'DRIVER' THEN 'ROLE_DRIVER'
  WHEN 'ADMIN' THEN 'ROLE_ADMIN'
  ELSE role END;
ALTER TABLE users MODIFY role ENUM('ROLE_ADMIN','ROLE_DRIVER','ROLE_PASSENGER') NOT NULL;

CREATE TABLE driver_ranks (
  id BINARY(16) NOT NULL PRIMARY KEY,
  name VARCHAR(30) NOT NULL UNIQUE,
  rank_weight DECIMAL(5,2) NOT NULL,
  registration_fee_xaf INT UNSIGNED NOT NULL,
  monthly_fee_xaf INT UNSIGNED NOT NULL,
  visibility_weight DECIMAL(6,3) NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

INSERT INTO driver_ranks (id,name,rank_weight,registration_fee_xaf,monthly_fee_xaf,visibility_weight,active) VALUES
(UUID_TO_BIN(UUID()),'Bronze',1,0,0,1.000,TRUE),
(UUID_TO_BIN(UUID()),'Silver',2,0,0,1.500,TRUE),
(UUID_TO_BIN(UUID()),'Gold',3,0,0,2.000,TRUE);

ALTER TABLE driver_profiles
  ADD COLUMN account_status ENUM('PENDING_ADMIN_APPROVAL','PENDING_PAYMENT','ACTIVE','SUSPENDED','EXPIRED') NOT NULL DEFAULT 'PENDING_ADMIN_APPROVAL',
  ADD COLUMN availability ENUM('OFFLINE','AVAILABLE','OCCUPIED') NOT NULL DEFAULT 'OFFLINE',
  ADD COLUMN rank_id BINARY(16) NULL,
  ADD COLUMN rejection_reason VARCHAR(500) NULL,
  ADD COLUMN grace_period_until TIMESTAMP(6) NULL,
  ADD COLUMN visibility_override_weight DECIMAL(6,3) NULL,
  ADD COLUMN biometric_similarity_score DECIMAL(6,2) NULL,
  ADD CONSTRAINT fk_driver_rank FOREIGN KEY (rank_id) REFERENCES driver_ranks(id),
  ADD INDEX ix_driver_admin_queue (account_status, created_at),
  ADD INDEX ix_driver_directory (account_status, availability, rank_id);

CREATE TABLE subscriptions (
  id BINARY(16) NOT NULL PRIMARY KEY,
  driver_id BINARY(16) NOT NULL,
  rank_id BINARY(16) NOT NULL,
  amount_xaf INT UNSIGNED NOT NULL,
  status ENUM('PENDING','PAID','FAILED','EXPIRED') NOT NULL DEFAULT 'PENDING',
  period_start TIMESTAMP(6) NULL,
  period_end TIMESTAMP(6) NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_admin_subscription_driver FOREIGN KEY (driver_id) REFERENCES driver_profiles(user_id),
  CONSTRAINT fk_admin_subscription_rank FOREIGN KEY (rank_id) REFERENCES driver_ranks(id),
  INDEX ix_subscription_status (status, created_at)
) ENGINE=InnoDB;

CREATE TABLE driver_verification_media (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  driver_id BINARY(16) NOT NULL,
  document_type ENUM('NATIONAL_ID','SELFIE','DRIVER_LICENSE','VEHICLE_REGISTRATION','INSURANCE','MAIRIE_VIGNETTE') NOT NULL,
  content_type VARCHAR(80) NOT NULL,
  file_data LONGBLOB NOT NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_driver_media_profile FOREIGN KEY (driver_id) REFERENCES driver_profiles(user_id) ON DELETE CASCADE,
  INDEX ix_driver_media (driver_id, document_type, created_at)
) ENGINE=InnoDB;

CREATE TABLE admin_audit_logs (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  admin_id BINARY(16) NOT NULL,
  target_id BINARY(16) NULL,
  action_type VARCHAR(80) NOT NULL,
  reason VARCHAR(500) NULL,
  metadata JSON NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_admin_audit_actor FOREIGN KEY (admin_id) REFERENCES users(id),
  INDEX ix_admin_audit_target (target_id, created_at),
  INDEX ix_admin_audit_action (action_type, created_at)
) ENGINE=InnoDB;

CREATE TABLE system_config (
  config_key VARCHAR(100) NOT NULL PRIMARY KEY,
  config_value VARCHAR(500) NOT NULL,
  updated_by BINARY(16) NULL,
  updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_system_config_admin FOREIGN KEY (updated_by) REFERENCES users(id)
) ENGINE=InnoDB;

INSERT INTO system_config(config_key,config_value) VALUES
('moto.second_passenger_surcharge_percent','40.00'),
('passenger.reactivation_fine_xaf','2500');
