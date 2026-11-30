# TeboRide architecture

## Deployment shape

Start with a Spring Boot modular monolith backed by MySQL 8. The trip lifecycle, fare snapshot and payment state need consistent transaction boundaries; separate deployables would add operational complexity before the product boundaries and traffic are known. Keep packages aligned to capabilities so dispatch, payment and messaging can be extracted later without moving persistence ownership casually.

```text
React web frontend / Admin client
          |
   REST API (api)
          |
  Use cases (service) ---- Fare policy (fare)
          |                      |
  Domain rules (domain)     active fare rules
          |
 Repositories (repository)
          |
     MySQL 8
```

## Responsibilities

- **API:** versioned HTTP resources and input validation. Implemented routes cover health, car and motorcycle fare quotes, and biometric registration.
- **Service:** fare lookup and quote calculation; Rekognition duplicate search/index plus rider/driver record creation.
- **Domain:** legal trip transitions and fare concepts independent of HTTP or database frameworks.
- **Repository:** persistence adapters; Flyway owns schema changes and Hibernate runs in `validate` mode.
- **Integrations:** payment gateway, maps/routing, SMS/push and identity verification sit behind interfaces and are configured per environment.

## Core flows

1. The web client asks for a motorcycle quote. The API uses an active database rule and calculates XAF on the server. Car tiers have a separate matrix, which must be populated with operator-approved rates before car quotes are enabled.
2. Trip creation is the next workflow to implement. It must validate the fare against the active server rule, store the fare/currency snapshot, and record its initial event transactionally.
3. Dispatch is a planned workflow: select a verified, available driver and vehicle, then assign conditionally so concurrent workers cannot take the same trip.
4. Driver actions move the trip through `REQUESTED → ACCEPTED → ARRIVING → IN_PROGRESS → COMPLETED`. Cancellation is valid from eligible pre-completion states. Each transition records an append-only trip event.
5. Payment initiation and verified provider callbacks are planned integrations; the database includes initial payment and webhook tables.

## Database decisions

- UUIDs use `BINARY(16)`; convert through one shared UUID persistence utility when JPA entities are introduced.
- `trips` holds route details, quote snapshot, vehicle kind, passenger count, and PIN hash/expiry. Motorcycle and car fare rules are temporal so old trips remain auditable after pricing changes.
- `trip_events` is the transition audit trail. `idempotency_keys` prevents duplicate create/payment operations.
- Driver coordinates are stored separately from the profile so location updates stay small. The initial relational schema is adequate for a starter deployment; high-volume nearby-driver lookup should move to a geo index such as MySQL spatial indexes or Redis GEO after measuring dispatch load.
- Store timestamps in UTC and redact or minimize personal data in logs. Production credentials belong in a secret manager.

## Security and reliability

- Derive fare inputs and accepted state on the server; a browser client is not a trusted pricing authority. The fare API does not accept a client-submitted total.
- Bind idempotency keys to the authenticated actor and a canonical request hash; reject reuse with a different payload. Expire keys only after the retry window.
- Require authentication, role-based authorization, rate limits, request-size limits, TLS, secret rotation, backups and retention controls before production launch.
- Use an outbox for reliable event delivery when dispatch notifications or payment callbacks become asynchronous.

## Open product decisions

The blueprint specifies the motorcycle base fare (200 XAF), per-kilometer rate (150 XAF), second-passenger distance surcharge (40%), umbrella addition (100 XAF), and reactivation fee (2,500 XAF). It does not specify car prices, routing provider, payment account details, authentication protocol, cancellation thresholds, coverage boundaries, or data retention period. The migrations seed only the specified motorcycle values; fill the car matrix and choose those operational policies before launch.

The current build is a working foundation, not a production-ready ride service. Before launch, implement authenticated trip booking and driver dispatch, private real-time PIN delivery, full penalty transitions, mobile money create/webhook handling, liveness, admin document review, and role-based security. AWS stores the face vectors; minimize retention and disclose biometric processing to users.
