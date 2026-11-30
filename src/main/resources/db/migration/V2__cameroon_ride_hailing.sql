-- Cameroon-specific identity, vehicle, fare, integrity and trip-handshake extensions.
ALTER TABLE driver_profiles ADD COLUMN aws_face_id VARCHAR(255) NULL UNIQUE;
ALTER TABLE vehicles ADD COLUMN vehicle_type ENUM('CAR','MOTORCYCLE') NOT NULL DEFAULT 'CAR';
ALTER TABLE vehicles ADD COLUMN brand VARCHAR(50) NOT NULL DEFAULT 'Unknown';
ALTER TABLE vehicles ADD COLUMN model VARCHAR(50) NOT NULL DEFAULT 'Unknown';
ALTER TABLE vehicles ADD COLUMN document_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING';

CREATE TABLE passenger_integrity (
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

CREATE TABLE car_attributes (
  vehicle_id BINARY(16) NOT NULL PRIMARY KEY,
  seat_capacity TINYINT UNSIGNED NOT NULL,
  comfort_tier ENUM('BASIC','COMFORT','PREMIUM') NOT NULL DEFAULT 'BASIC',
  air_conditioned BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_car_attrs_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
  CONSTRAINT chk_car_attrs_seats CHECK (seat_capacity BETWEEN 2 AND 12)
) ENGINE=InnoDB;

CREATE TABLE motorcycle_attributes (
  vehicle_id BINARY(16) NOT NULL PRIMARY KEY,
  engine_size_cc SMALLINT UNSIGNED NOT NULL DEFAULT 125,
  has_passenger_helmet BOOLEAN NOT NULL DEFAULT FALSE,
  has_umbrella_canopy BOOLEAN NOT NULL DEFAULT FALSE,
  has_reflective_vest BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_moto_attrs_vehicle FOREIGN KEY (vehicle_id) REFERENCES vehicles(id) ON DELETE CASCADE,
  CONSTRAINT chk_moto_attrs_engine CHECK (engine_size_cc > 0)
) ENGINE=InnoDB;

CREATE TABLE driver_documents (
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

CREATE TABLE car_fare_rules (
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

CREATE TABLE motorcycle_fare_rules (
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

ALTER TABLE trips ADD COLUMN vehicle_type ENUM('CAR','MOTORCYCLE') NOT NULL DEFAULT 'CAR';
ALTER TABLE trips ADD COLUMN passenger_count TINYINT UNSIGNED NOT NULL DEFAULT 1;
ALTER TABLE trips ADD COLUMN umbrella_requested BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE trips ADD COLUMN pickup_latitude DECIMAL(10,7) NULL;
ALTER TABLE trips ADD COLUMN pickup_longitude DECIMAL(10,7) NULL;
ALTER TABLE trips ADD COLUMN destination_latitude DECIMAL(10,7) NULL;
ALTER TABLE trips ADD COLUMN destination_longitude DECIMAL(10,7) NULL;
ALTER TABLE trips ADD COLUMN verification_pin_hash VARCHAR(255) NULL;
ALTER TABLE trips ADD COLUMN pin_expires_at TIMESTAMP(6) NULL;
ALTER TABLE trips MODIFY COLUMN status ENUM('REQUESTED','ACCEPTED','ARRIVING','ARRIVED','IN_PROGRESS','COMPLETED','CANCELLED') NOT NULL DEFAULT 'REQUESTED';
ALTER TABLE trips MODIFY COLUMN currency CHAR(3) NOT NULL DEFAULT 'XAF';
ALTER TABLE trips ADD CONSTRAINT chk_trip_passengers CHECK (passenger_count >= 1 AND (vehicle_type <> 'MOTORCYCLE' OR passenger_count <= 2));

CREATE TABLE integrity_events (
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

CREATE TABLE reactivation_payments (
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

CREATE TABLE webhook_events (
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
VALUES (UUID_TO_BIN(UUID()), 1, 9999, 200, 150, 40.00, 100, UTC_TIMESTAMP(6));
