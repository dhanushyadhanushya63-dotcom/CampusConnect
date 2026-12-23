# Security Policy

## Current Prototype Scope
The current repository contains a **client-side frontend prototype** powered by browser `localStorage`. Do not enter real passwords or sensitive personal information.

## Planned Production Controls (Spring Boot Backend)
- Password hashing with BCrypt
- Signed JWT / HttpOnly session authentication
- Role-based authorization (`ROLE_STUDENT`, `ROLE_FACULTY`, `ROLE_ADMIN`)
- Input validation using Jakarta Bean Validation
- Parameterized queries via Spring Data JPA
- Strict CORS policy & HTTPS enforcement

## Reporting a Vulnerability
Please open a private security advisory on GitHub or contact the project maintainer directly with steps to reproduce.
