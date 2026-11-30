# Blueprint implementation map

This codebase began empty. The supplied six-page blueprint is the product reference; this file marks which parts have working code and which are still design/schema groundwork.

## Implemented in this starter

- React 18 + Vite + Tailwind frontend with rider ride selection, motorcycle quote form, browser geolocation helper, and camera capture registration form.
- Java 17 + Spring Boot API with health, car/motorcycle fare quote routes, and biometric registration.
- AWS Rekognition face-collection lookup at a 95% threshold, face indexing, and rider/driver profile creation.
- MySQL 8 Flyway migrations and a self-contained import file at `database/teboride_export.sql`.
- Motorcycle pricing from the blueprint: 200 XAF base, 150 XAF/km, 40% on distance for the second passenger, and 100 XAF umbrella addition.
- Driver/car/motorcycle attributes, document review status, passenger integrity states, trip PIN hash/expiry fields, fine/payment state, and webhook idempotency tables.

## Schema present, workflows still pending

The database includes cars and comfort tiers, passenger trust scores and penalties, trip status/event history, the four-digit verification PIN hash and expiry, driver document reviews, and Campay/Monetbil payment records. The corresponding authenticated trip creation, dispatch, status transition, PIN delivery, penalty escalation, document review, payment initiation and verified webhook workflows are not implemented yet.

The web app disables car fare selection until operators add real `car_fare_rules`. It does not include a maps/routing integration, live trip map, or completed trip workflow. The identity endpoint requires an AWS Rekognition collection and valid AWS credentials. Collection creation, face liveness, retention policy, and biometric consent/legal language need deployment-specific configuration.

## Before production

Implement real authentication and role-based authorization, protect private WebSocket destinations, configure trip and cancellation rules, set car rates and service coverage, connect a routing provider, and complete and verify payment-provider callbacks. Use TLS, secret management, operational monitoring, database backups, and a retention/deletion process for personal and biometric data.
