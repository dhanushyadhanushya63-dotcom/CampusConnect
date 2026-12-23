# CampusConnect Architecture

## High-Level Flow
```mermaid
flowchart LR
  User["Student / Faculty / Admin"] --> UI["Web Interface (HTML / CSS / JS)"]
  UI --> Store["Demo State (localStorage)"]
  UI -. "v2.0 API Integration" .-> API["Spring Boot REST API"]
  API -. "JPA / Hibernate" .-> DB["MySQL Database"]
```

## Frontend Page Map
- `index.html` — Client showcase & guided presentation mode
- `login.html` & `register.html` — Role-based authentication flows
- `events.html` — Searchable event directory
- `announcements.html` — Priority campus notice board
- `student-dashboard.html` — Discovery, passes & profile
- `faculty-dashboard.html` — Create/edit events, registrants & CSV export
- `admin-dashboard.html` — Users, events, broadcasts & activity audit log

## Shared Modules
- `styles.css` — Design tokens, glassmorphism, animations & themes
- `pages.css` — Auth split layouts, catalog grids & sidebar dashboards
- `store.js` — Shared state, session, particles, confetti, toasts & QR helper
- `dashboard.js` — Controller for all standalone app pages
- `app.js` — Showcase animations, API flow simulator & presenter dock
