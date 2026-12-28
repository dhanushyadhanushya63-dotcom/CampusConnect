# CampusConnect Backend Endpoints Quick Reference

| Method | Endpoint | Controller | Purpose |
|---|---|---|---|
| GET | `/api/v1/health` | `HealthController` | API readiness probe |
| POST | `/api/v1/auth/register` | `AuthController` | Create account with BCrypt hashing |
| POST | `/api/v1/auth/login` | `AuthController` | Verify credentials & account status |
| GET/POST/PUT/DELETE | `/api/v1/events` | `EventController` | Full event CRUD |
| POST | `/api/v1/events/{id}/register` | `RegistrationController` | Register student & issue passCode |
| GET | `/api/v1/events/{id}/registrants` | `RegistrationController` | View event attendee list |
| GET | `/api/v1/students/{id}/registrations` | `RegistrationController` | Student digital passes |
| GET/PUT | `/api/v1/students/{id}/profile` | `StudentProfileController` | Load/update student profile |
| GET/POST/DELETE | `/api/v1/announcements` | `AnnouncementController` | Official notices feed |
| GET | `/api/v1/stats/registrations-by-category` | `EventStatsController` | Category chart analytics |
| GET | `/api/v1/admin/stats` | `AdminController` | Admin KPI counts |
| GET/PATCH | `/api/v1/admin/users` | `AdminController` | Manage accounts & status |
