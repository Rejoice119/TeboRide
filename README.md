# TeboRide

Cameroon ride-hailing starter platform based on the supplied technical blueprint: React 18/Vite/Tailwind web frontend, Java 17/Spring Boot API, MySQL 8, XAF fare calculations, and AWS Rekognition face matching.

## Run the full stack

1. Copy `.env.example` to `.env`; set local MySQL credentials and AWS credentials/region for biometric registration.
2. Run `docker compose up --build` from the project root.
3. Open `http://localhost:5173`; API health is at `http://localhost:8080/api/v1/health`.

The API waits for MySQL, then Flyway applies the migrations. Create the Rekognition face collection named by `AWS_REKOGNITION_COLLECTION` in the configured AWS region before using identity registration. AWS keys are optional for fare quotes, but required for biometric registration. Use an AWS role or local credentials; never commit credentials.

For separate development servers, start MySQL with `docker compose up -d mysql`, run `mvn spring-boot:run` at the root, then run `npm install` and `npm run dev` inside `frontend/`. Set `VITE_API_BASE_URL` if the API is not on `http://localhost:8080/api/v1`.

## Project layout

- `frontend/`: React rider interface, Vite build, Tailwind setup, camera capture, geolocation, quote client.
- `src/main/java/com/teboride/api/`: Spring Boot API, AWS Rekognition identity registration, fare endpoints, configuration.
- `src/main/resources/db/migration/`: Flyway schema migrations.
- `database/teboride_schema.sql`: standalone MySQL 8 schema and initial motorcycle fare row.
- `docs/architecture.md` and `docs/blueprint-mapping.md`: architecture, blueprint coverage, and outstanding workflows.

## Implemented API

- `GET /api/v1/health`
- `POST /api/v1/fares/motorcycle` â€” server-side fare, using the blueprint's 200 XAF base, 150 XAF/km, 40% second-passenger distance surcharge, and 100 XAF umbrella addition.
- `POST /api/v1/fares/car` â€” server-side tier/capacity lookup. Add local car rates to `car_fare_rules` before enabling it in the UI.
- `POST /api/v1/identity/register` â€” multipart face duplicate check/index and account creation. Driver registration also requires a license number.

The web app includes the passenger ride quote flow, camera-based registration, geolocation pickup helper, service selection, and safety information. Car pricing is intentionally disabled in the interface until the operator sets actual local car rates. Production trip dispatch, PIN delivery over authenticated WebSockets, full authorization/roles, liveness, and Campay/Monetbil charge/webhook processing still need their provider credentials and complete workflows; the database contains their initial data structures.

## Import/export the database

To import the self-contained dump into MySQL 8:

```sh
mysql -u root -p < database/teboride_schema.sql
```

To export a running database after data has been added:

```sh
mysqldump --single-transaction --routines --triggers -u root -p teboride > database/teboride_backup.sql
```

The checked-in schema export contains no real user records. Keep backups private because production data will contain personal and biometric reference data.

