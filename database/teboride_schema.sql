-- TeboRide import schema for MySQL 8 and XAMPP/phpMyAdmin.
CREATE DATABASE IF NOT EXISTS teboride CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE teboride;

CREATE TABLE IF NOT EXISTS users (
  id BINARY(16) NOT NULL PRIMARY KEY,
  email VARCHAR(255) NULL UNIQUE,
  phone_e164 VARCHAR(20) NOT NULL UNIQUE,
  display_name VARCHAR(120) NOT NULL,
  role ENUM('RIDER','DRIVER','ADMIN') NOT NULL,
  status ENUM('ACTIVE','SUSPENDED','PENDING_VERIFICATION') NOT NULL DEFAULT 'PENDING_VERIFICATION',
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS driver_profiles (
  user_id BINARY(16) NOT NULL PRIMARY KEY,
  license_number VARCHAR(80) NOT NULL UNIQUE,
  verification_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING',
  is_available BOOLEAN NOT NULL DEFAULT FALSE,
  rating DECIMAL(3,2) NOT NULL DEFAULT 5.00,
  aws_face_id VARCHAR(255) NULL UNIQUE,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_driver_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT chk_driver_rating CHECK (rating BETWEEN 0 AND 5)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS vehicles (
  id BINARY(16) NOT NULL PRIMARY KEY,
  driver_id BINARY(16) NOT NULL,
  plate_number VARCHAR(24) NOT NULL UNIQUE,
  make VARCHAR(60) NOT NULL,
  model VARCHAR(60) NOT NULL,
  manufacture_year SMALLINT UNSIGNED NOT NULL,
  color VARCHAR(40) NOT NULL,
  capacity TINYINT UNSIGNED NOT NULL,
  service_class ENUM('STANDARD','COMFORT','XL','PREMIUM') NOT NULL DEFAULT 'STANDARD',
  vehicle_type ENUM('CAR','MOTORCYCLE') NOT NULL DEFAULT 'CAR',
  brand VARCHAR(50) NOT NULL DEFAULT 'Unknown',
  document_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING',
  verification_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_vehicle_driver FOREIGN KEY (driver_id) REFERENCES driver_profiles(user_id),
  CONSTRAINT chk_vehicle_capacity CHECK (capacity BETWEEN 1 AND 16)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS driver_locations (
  driver_id BINARY(16) NOT NULL PRIMARY KEY,
  latitude DECIMAL(9,6) NOT NULL,
  longitude DECIMAL(9,6) NOT NULL,
  heading SMALLINT UNSIGNED NULL,
  recorded_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_location_driver FOREIGN KEY (driver_id) REFERENCES driver_profiles(user_id),
  CONSTRAINT chk_latitude CHECK (latitude BETWEEN -90 AND 90),
  CONSTRAINT chk_longitude CHECK (longitude BETWEEN -180 AND 180),
  INDEX ix_location_recency (recorded_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS fare_rules (
  id BINARY(16) NOT NULL PRIMARY KEY,
  service_class ENUM('STANDARD','COMFORT','XL','PREMIUM') NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'XAF',
  base_fare DECIMAL(12,2) NOT NULL,
  per_km DECIMAL(12,2) NOT NULL,
  per_minute DECIMAL(12,2) NOT NULL DEFAULT 0,
  minimum_fare DECIMAL(12,2) NOT NULL,
  booking_fee DECIMAL(12,2) NOT NULL DEFAULT 0,
  surge_multiplier DECIMAL(5,2) NOT NULL DEFAULT 1.00,
  effective_from TIMESTAMP(6) NOT NULL,
  effective_to TIMESTAMP(6) NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  INDEX ix_fare_lookup (service_class, effective_from, effective_to),
  CONSTRAINT chk_fare_amounts CHECK (base_fare >= 0 AND per_km >= 0 AND per_minute >= 0 AND minimum_fare >= 0 AND booking_fee >= 0 AND surge_multiplier >= 1)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS trips (
  id BINARY(16) NOT NULL PRIMARY KEY,
  rider_id BINARY(16) NOT NULL,
  driver_id BINARY(16) NULL,
  vehicle_id BINARY(16) NULL,
  fare_rule_id BINARY(16) NULL,
  status ENUM('REQUESTED','ACCEPTED','ARRIVING','ARRIVED','IN_PROGRESS','COMPLETED','CANCELLED') NOT NULL DEFAULT 'REQUESTED',
  vehicle_type ENUM('CAR','MOTORCYCLE') NOT NULL DEFAULT 'CAR',
  passenger_count TINYINT UNSIGNED NOT NULL DEFAULT 1,
  umbrella_requested BOOLEAN NOT NULL DEFAULT FALSE,
  verification_pin_hash VARCHAR(255) NULL,
  pin_expires_at TIMESTAMP(6) NULL,
  service_class ENUM('STANDARD','COMFORT','XL','PREMIUM') NOT NULL,
  pickup_label VARCHAR(255) NOT NULL,
  pickup_latitude DECIMAL(10,7) NULL,
  pickup_longitude DECIMAL(10,7) NULL,
  destination_label VARCHAR(255) NOT NULL,
  destination_latitude DECIMAL(10,7) NULL,
  destination_longitude DECIMAL(10,7) NULL,
  estimated_distance_km DECIMAL(8,2) NULL,
  estimated_duration_minutes SMALLINT UNSIGNED NULL,
  quoted_fare DECIMAL(12,2) NOT NULL,
  final_fare DECIMAL(12,2) NULL,
  currency CHAR(3) NOT NULL DEFAULT 'XAF',
  requested_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  accepted_at TIMESTAMP(6) NULL,
  started_at TIMESTAMP(6) NULL,
  completed_at TIMESTAMP(6) NULL,
  cancelled_at TIMESTAMP(6) NULL,
  cancel_reason VARCHAR(255) NULL,
  version BIGINT UNSIGNED NOT NULL DEFAULT 0,
  CONSTRAINT fk_trip_rider FOREIGN KEY (rider_id) REFERENCES users(id),
  CONSTRAINT fk_trip_driver FOREIGN KEY (driver_id) REFERENCES driver_profiles(user_id),
  CONSTRAINT fk_trip_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id),
  CONSTRAINT fk_trip_fare_rule FOREIGN KEY (fare_rule_id) REFERENCES fare_rules(id),
  INDEX ix_trip_rider_status (rider_id, status, requested_at),
  INDEX ix_trip_driver_status (driver_id, status, requested_at),
  INDEX ix_trip_dispatch (status, service_class, requested_at),
  CONSTRAINT chk_trip_fares CHECK (quoted_fare >= 0 AND (final_fare IS NULL OR final_fare >= 0))
  ,CONSTRAINT chk_trip_passengers CHECK (passenger_count >= 1 AND (vehicle_type <> 'MOTORCYCLE' OR passenger_count <= 2))
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS trip_events (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  trip_id BINARY(16) NOT NULL,
  actor_id BINARY(16) NULL,
  event_type VARCHAR(40) NOT NULL,
  from_status VARCHAR(24) NULL,
  to_status VARCHAR(24) NULL,
  metadata JSON NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_event_trip FOREIGN KEY (trip_id) REFERENCES trips(id),
  CONSTRAINT fk_event_actor FOREIGN KEY (actor_id) REFERENCES users(id),
  INDEX ix_trip_events (trip_id, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS payments (
  id BINARY(16) NOT NULL PRIMARY KEY,
  trip_id BINARY(16) NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  currency CHAR(3) NOT NULL,
  provider VARCHAR(40) NULL,
  provider_reference VARCHAR(120) NULL UNIQUE,
  status ENUM('PENDING','AUTHORIZED','CAPTURED','FAILED','REFUNDED') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_payment_trip FOREIGN KEY (trip_id) REFERENCES trips(id),
  INDEX ix_payment_trip_status (trip_id, status),
  CONSTRAINT chk_payment_amount CHECK (amount >= 0)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS idempotency_keys (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  actor_id BINARY(16) NOT NULL,
  idempotency_key VARCHAR(128) NOT NULL,
  request_hash BINARY(32) NOT NULL,
  response_status SMALLINT UNSIGNED NULL,
  response_body JSON NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  expires_at TIMESTAMP(6) NOT NULL,
  CONSTRAINT fk_idempotency_actor FOREIGN KEY (actor_id) REFERENCES users(id),
  UNIQUE KEY uq_actor_idempotency (actor_id, idempotency_key),
  INDEX ix_idempotency_expiry (expires_at)
) ENGINE=InnoDB;


-- Cameroon-specific identity, vehicle, fare, integrity and trip-handshake extensions.
CREATE TABLE IF NOT EXISTS passenger_integrity (
  user_id BINARY(16) NOT NULL PRIMARY KEY,
  trust_score TINYINT UNSIGNED NOT NULL DEFAULT 100,
  cancellation_strikes INT UNSIGNED NOT NULL DEFAULT 0,
  severity_level TINYINT UNSIGNED NOT NULL DEFAULT 0,
  account_status ENUM('ACTIVE','RESTRICTED','SUSPENDED','BLOCKED') NOT NULL DEFAULT 'ACTIVE',
  aws_face_id VARCHAR(255) NULL UNIQUE,
  suspension_end_time DATETIME NULL,
  updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_integrity_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT chk_integrity_score CHECK (trust_score <= 100)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS car_attributes (
  vehicle_id BINARY(16) NOT NULL PRIMARY KEY,
  seat_capacity TINYINT UNSIGNED NOT NULL,
  comfort_tier ENUM('BASIC','COMFORT','PREMIUM') NOT NULL DEFAULT 'BASIC',
  air_conditioned BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_car_attrs_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
  CONSTRAINT chk_car_attrs_seats CHECK (seat_capacity BETWEEN 2 AND 12)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS motorcycle_attributes (
  vehicle_id BINARY(16) NOT NULL PRIMARY KEY,
  engine_size_cc SMALLINT UNSIGNED NOT NULL DEFAULT 125,
  has_passenger_helmet BOOLEAN NOT NULL DEFAULT FALSE,
  has_umbrella_canopy BOOLEAN NOT NULL DEFAULT FALSE,
  has_reflective_vest BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_moto_attrs_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
  CONSTRAINT chk_moto_attrs_engine CHECK (engine_size_cc > 0)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS driver_documents (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  driver_id BINARY(16) NOT NULL,
  document_type ENUM('NATIONAL_ID','DRIVER_LICENSE','VEHICLE_REGISTRATION','ROADWORTHINESS','INSURANCE') NOT NULL,
  storage_key VARCHAR(512) NOT NULL,
  review_status ENUM('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
  reviewed_by BINARY(16) NULL,
  reviewed_at TIMESTAMP(6) NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_driver_document_profile FOREIGN KEY (driver_id) REFERENCES driver_profiles(user_id) ON DELETE CASCADE,
  CONSTRAINT fk_driver_document_reviewer FOREIGN KEY (reviewed_by) REFERENCES users(id),
  INDEX ix_driver_document_review (review_status, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS car_fare_rules (
  id BINARY(16) NOT NULL PRIMARY KEY,
  comfort_tier ENUM('BASIC','COMFORT','PREMIUM') NOT NULL,
  min_seats TINYINT UNSIGNED NOT NULL,
  max_seats TINYINT UNSIGNED NOT NULL,
  base_fare_xaf INT UNSIGNED NOT NULL,
  per_km_xaf INT UNSIGNED NOT NULL,
  effective_from TIMESTAMP(6) NOT NULL,
  effective_to TIMESTAMP(6) NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT chk_car_fare_seats CHECK (max_seats >= min_seats),
  INDEX ix_car_fare_active (active, comfort_tier, effective_from, effective_to)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS motorcycle_fare_rules (
  id BINARY(16) NOT NULL PRIMARY KEY,
  min_engine_cc SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  max_engine_cc SMALLINT UNSIGNED NOT NULL DEFAULT 9999,
  base_fare_xaf INT UNSIGNED NOT NULL DEFAULT 200,
  per_km_xaf INT UNSIGNED NOT NULL DEFAULT 150,
  second_passenger_surcharge_percent DECIMAL(5,2) NOT NULL DEFAULT 40.00,
  umbrella_surcharge_xaf INT UNSIGNED NOT NULL DEFAULT 100,
  effective_from TIMESTAMP(6) NOT NULL,
  effective_to TIMESTAMP(6) NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT chk_moto_fare_cc CHECK (max_engine_cc >= min_engine_cc),
  INDEX ix_moto_fare_active (active, min_engine_cc, max_engine_cc, effective_from, effective_to)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS integrity_events (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  passenger_id BINARY(16) NOT NULL,
  trip_id BINARY(16) NULL,
  event_type ENUM('CANCELLATION_STRIKE','NO_SHOW','RESTRICTION','SUSPENSION','BLOCK','REACTIVATION') NOT NULL,
  score_delta SMALLINT NOT NULL,
  reason VARCHAR(255) NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_integrity_event_user FOREIGN KEY (passenger_id) REFERENCES users(id),
  CONSTRAINT fk_integrity_event_trip FOREIGN KEY (trip_id) REFERENCES trips(id),
  INDEX ix_integrity_event_history (passenger_id, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reactivation_payments (
  id BINARY(16) NOT NULL PRIMARY KEY,
  passenger_id BINARY(16) NOT NULL,
  provider ENUM('CAMPAY','MONETBIL') NOT NULL,
  provider_reference VARCHAR(120) NOT NULL UNIQUE,
  amount_xaf INT UNSIGNED NOT NULL DEFAULT 2500,
  status ENUM('PENDING','SUCCESS','FAILED','CANCELLED') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  paid_at TIMESTAMP(6) NULL,
  CONSTRAINT fk_reactivation_user FOREIGN KEY (passenger_id) REFERENCES users(id),
  CONSTRAINT chk_reactivation_amount CHECK (amount_xaf = 2500),
  INDEX ix_reactivation_status (status, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS webhook_events (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  provider ENUM('CAMPAY','MONETBIL') NOT NULL,
  provider_event_id VARCHAR(160) NOT NULL,
  payload JSON NOT NULL,
  processed_at TIMESTAMP(6) NULL,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  UNIQUE KEY uq_provider_event (provider, provider_event_id)
) ENGINE=InnoDB;

INSERT INTO motorcycle_fare_rules
  (id, min_engine_cc, max_engine_cc, base_fare_xaf, per_km_xaf,
   second_passenger_surcharge_percent, umbrella_surcharge_xaf, effective_from)
VALUES (UNHEX(REPLACE(UUID(), '-', '')), 1, 9999, 200, 150, 40.00, 100, UTC_TIMESTAMP(6));

-- Mark this imported schema as aligned with Flyway V2 so the API does not replay DDL.
CREATE TABLE IF NOT EXISTS flyway_schema_history (
  installed_rank INT NOT NULL,
  version VARCHAR(50) NULL,
  description VARCHAR(200) NOT NULL,
  type VARCHAR(20) NOT NULL,
  script VARCHAR(1000) NOT NULL,
  checksum INT NULL,
  installed_by VARCHAR(100) NOT NULL,
  installed_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  execution_time INT NOT NULL,
  success TINYINT(1) NOT NULL,
  CONSTRAINT flyway_schema_history_pk PRIMARY KEY (installed_rank),
  INDEX flyway_schema_history_s_idx (success)
) ENGINE=InnoDB;
INSERT IGNORE INTO flyway_schema_history
  (installed_rank, version, description, type, script, checksum, installed_by, execution_time, success)
VALUES (1, '2', 'Cameroon ride hailing baseline', 'BASELINE', '<< Flyway Baseline >>', NULL, 'teboride-schema', 0, 1);

-- Blueprint entities: rank subscriptions, driver lifecycle, payment and integrity.
CREATE TABLE IF NOT EXISTS driver_ranks (
 id BINARY(16) PRIMARY KEY, name ENUM('BRONZE','SILVER','GOLD') NOT NULL UNIQUE,
 rank_weight DECIMAL(5,2) NOT NULL, registration_fee_xaf INT UNSIGNED NOT NULL,
 monthly_fee_xaf INT UNSIGNED NOT NULL, visibility_weight DECIMAL(5,2) NOT NULL,
 INDEX ix_rank_weight(rank_weight)
) ENGINE=InnoDB;
INSERT IGNORE INTO driver_ranks (id, name, rank_weight, registration_fee_xaf, monthly_fee_xaf, visibility_weight) VALUES
(UNHEX(REPLACE(UUID(), '-', '')),'BRONZE',1.00,10000,5000,1.00),
(UNHEX(REPLACE(UUID(), '-', '')),'SILVER',2.00,20000,10000,2.00),
(UNHEX(REPLACE(UUID(), '-', '')),'GOLD',3.00,35000,18000,3.00);
CREATE TABLE IF NOT EXISTS drivers (
 user_id BINARY(16) PRIMARY KEY, rank_id BINARY(16) NULL,
 account_status ENUM('PENDING_ADMIN_APPROVAL','PENDING_PAYMENT','ACTIVE','SUSPENDED','EXPIRED') NOT NULL DEFAULT 'PENDING_ADMIN_APPROVAL',
 availability ENUM('OFFLINE','AVAILABLE','OCCUPIED') NOT NULL DEFAULT 'OFFLINE',
 average_rating DECIMAL(3,2) NOT NULL DEFAULT 5.00, approved_at DATETIME NULL,
 CONSTRAINT fk_drivers_user FOREIGN KEY(user_id) REFERENCES users(id),
 CONSTRAINT fk_drivers_rank FOREIGN KEY(rank_id) REFERENCES driver_ranks(id),
 INDEX ix_driver_visibility(account_status,availability,rank_id,average_rating)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS subscriptions (
 id BINARY(16) PRIMARY KEY, driver_id BINARY(16) NOT NULL, rank_id BINARY(16) NOT NULL,
 status ENUM('PENDING_PAYMENT','ACTIVE','SUSPENDED','EXPIRED') NOT NULL,
 start_date DATE NULL, end_date DATE NULL, grace_started_at DATETIME NULL,
 initial_fee_xaf INT UNSIGNED NOT NULL, renewal_fee_xaf INT UNSIGNED NOT NULL,
 CONSTRAINT fk_subscription_driver FOREIGN KEY(driver_id) REFERENCES drivers(user_id),
 CONSTRAINT fk_subscription_rank FOREIGN KEY(rank_id) REFERENCES driver_ranks(id),
 INDEX ix_subscription_expiry(status,end_date,grace_started_at)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS passengers (
 user_id BINARY(16) PRIMARY KEY, created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
 CONSTRAINT fk_passenger_user FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS reactivation_orders (
 id BINARY(16) PRIMARY KEY, passenger_id BINARY(16) NOT NULL,
 provider ENUM('CAMPAY','MONETBIL') NOT NULL, provider_reference VARCHAR(160) NOT NULL UNIQUE,
 amount_xaf INT UNSIGNED NOT NULL DEFAULT 2500,
 status ENUM('PENDING','PAID','FAILED') NOT NULL DEFAULT 'PENDING',
 created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), paid_at DATETIME NULL,
 CONSTRAINT fk_reactivation_passenger FOREIGN KEY(passenger_id) REFERENCES passengers(user_id),
 CONSTRAINT chk_reactivation_fixed_fee CHECK(amount_xaf=2500), INDEX ix_reactivation_lookup(status,created_at)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS driver_activity_logs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, driver_id BINARY(16) NOT NULL,
 activity_type ENUM('ONLINE','OFFLINE','TRIP_COMPLETED') NOT NULL,
 occurred_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), trip_id BINARY(16) NULL,
 CONSTRAINT fk_activity_driver FOREIGN KEY(driver_id) REFERENCES drivers(user_id),
 INDEX ix_activity_driver_time(driver_id,occurred_at)
) ENGINE=InnoDB;


