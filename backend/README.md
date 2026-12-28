# CampusConnect Backend Starter (Spring Boot + MySQL)

This starter blueprint prepares the backend API layer designed to replace browser `localStorage` in v2.0.

## Prerequisites
- Java 21+
- Maven 3.9+
- Docker Desktop (or local MySQL 8)

## Quick Start
1. Start MySQL & phpMyAdmin:
   ```bash
   docker compose up -d
   ```
2. Configure environment variables (`DB_URL`, `DB_USER`, `DB_PASSWORD`).
3. Run the Spring Boot server:
   ```bash
   cd backend && mvn spring-boot:run
   ```
4. Test APIs at `http://localhost:8080/api/v1/events` using Postman.
