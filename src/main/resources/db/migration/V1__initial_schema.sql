CREATE TABLE users (
  id BINARY(16) NOT NULL PRIMARY KEY,
  email VARCHAR(255) NULL UNIQUE,
  phone_e164 VARCHAR(20) NOT NULL UNIQUE,
  display_name VARCHAR(120) NOT NULL,
  role ENUM('RIDER','DRIVER','ADMIN') NOT NULL,
  status ENUM('ACTIVE','SUSPENDED','PENDING_VERIFICATION') NOT NULL DEFAULT 'PENDING_VERIFICATION',
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
) ENGINE=InnoDB;

CREATE TABLE driver_profiles (
  user_id BINARY(16) NOT NULL PRIMARY KEY,
  license_number VARCHAR(80) NOT NULL UNIQUE,
  verification_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING',
  is_available BOOLEAN NOT NULL DEFAULT FALSE,
  rating DECIMAL(3,2) NOT NULL DEFAULT 5.00,
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_driver_user FOREIGN KEY (user_id) REFERENCES users(id),
  CONSTRAINT chk_driver_rating CHECK (rating BETWEEN 0 AND 5)
) ENGINE=InnoDB;

CREATE TABLE vehicles (
  id BINARY(16) NOT NULL PRIMARY KEY,
  driver_id BINARY(16) NOT NULL,
  plate_number VARCHAR(24) NOT NULL UNIQUE,
  make VARCHAR(60) NOT NULL,
  model VARCHAR(60) NOT NULL,
  manufacture_year SMALLINT UNSIGNED NOT NULL,
  color VARCHAR(40) NOT NULL,
  capacity TINYINT UNSIGNED NOT NULL,
  service_class ENUM('STANDARD','COMFORT','XL','PREMIUM') NOT NULL DEFAULT 'STANDARD',
  verification_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  CONSTRAINT fk_vehicle_driver FOREIGN KEY (driver_id) REFERENCES driver_profiles(user_id),
  CONSTRAINT chk_vehicle_capacity CHECK (capacity BETWEEN 1 AND 16)
) ENGINE=InnoDB;

CREATE TABLE driver_locations (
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

CREATE TABLE fare_rules (
  id BINARY(16) NOT NULL PRIMARY KEY,
  service_class ENUM('STANDARD','COMFORT','XL','PREMIUM') NOT NULL,
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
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

CREATE TABLE trips (
  id BINARY(16) NOT NULL PRIMARY KEY,
  rider_id BINARY(16) NOT NULL,
  driver_id BINARY(16) NULL,
  vehicle_id BINARY(16) NULL,
  fare_rule_id BINARY(16) NULL,
  status ENUM('REQUESTED','ACCEPTED','ARRIVING','IN_PROGRESS','COMPLETED','CANCELLED') NOT NULL DEFAULT 'REQUESTED',
  service_class ENUM('STANDARD','COMFORT','XL','PREMIUM') NOT NULL,
  pickup_label VARCHAR(255) NOT NULL,
  pickup_latitude DECIMAL(9,6) NOT NULL,
  pickup_longitude DECIMAL(9,6) NOT NULL,
  destination_label VARCHAR(255) NOT NULL,
  destination_latitude DECIMAL(9,6) NOT NULL,
  destination_longitude DECIMAL(9,6) NOT NULL,
  estimated_distance_km DECIMAL(8,2) NULL,
  estimated_duration_minutes SMALLINT UNSIGNED NULL,
  quoted_fare DECIMAL(12,2) NOT NULL,
  final_fare DECIMAL(12,2) NULL,
  currency CHAR(3) NOT NULL DEFAULT 'NGN',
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
) ENGINE=InnoDB;

CREATE TABLE trip_events (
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

CREATE TABLE payments (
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

CREATE TABLE idempotency_keys (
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
