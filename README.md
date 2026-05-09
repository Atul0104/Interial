# Interior Project

This repository contains a full-stack Interior Design application with:

- `project backend/` — Spring Boot backend using Java 17, Spring Boot 3.5.4, Spring Web, Spring Data JPA, and MySQL runtime support.
- `project frontend/` — Angular frontend using Angular 20 and related libraries.

## Project structure

- `project backend/`
  - `pom.xml` — Maven build configuration
  - `src/main/java/` — backend application code
  - `src/main/resources/application.properties` — runtime configuration
- `project frontend/`
  - `package.json` — frontend scripts and dependencies
  - `src/` — Angular application source files

## Prerequisites

- Java 17 SDK
- Maven or use the included Maven wrapper (`mvnw` / `mvnw.cmd`)
- Node.js and npm
- Angular CLI for local development (optional if using npm scripts)
- MySQL database for runtime, if backend connects to a MySQL datasource

## Backend setup

1. Open a terminal in `project backend/`.
2. Run:

```bash
./mvnw spring-boot:run
```

or on Windows:

```bash
mvnw.cmd spring-boot:run
```

3. If you prefer to build a jar first:

```bash
./mvnw clean package
java -jar target/project-0.0.1-SNAPSHOT.jar
```

## Frontend setup

1. Open a terminal in `project frontend/`.
2. Install dependencies:

```bash
npm install
```

3. Start the Angular development server:

```bash
npm start
```

4. Open the app in a browser at `http://localhost:4200/`.

## Build

- Backend: `./mvnw clean package`
- Frontend: `npm run build`

## Notes

- The backend uses `mysql-connector-j` at runtime, so configure the database settings in `project backend/src/main/resources/application.properties`.
- The frontend is a custom Angular application with routes, components, and responsive layouts under `project frontend/src/app/`.
- The current frontend package dependencies include Angular 20.1.0 and SweetAlert2.

## Useful commands

- `cd project backend && ./mvnw spring-boot:run`
- `cd project frontend && npm install && npm start`
- `cd project frontend && npm run build`

If you want, I can also replace `project frontend/README.md` with a project-specific version. 