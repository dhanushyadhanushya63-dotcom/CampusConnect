# CampusConnect REST API Specification

Base URL (Planned): `http://localhost:8080/api/v1`

## Authentication
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Register new account | Public |
| POST | `/auth/login` | Authenticate & issue token | Public |
| GET | `/auth/me` | Current user profile | Authenticated |

## Events
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/events` | List/filter events | Public |
| GET | `/events/{id}` | Single event details | Public |
| POST | `/events` | Create new event | Faculty / Admin |
| PUT | `/events/{id}` | Update event details | Faculty / Admin |
| DELETE | `/events/{id}` | Remove event | Faculty / Admin |

## Registrations
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/events/{id}/register` | Register current student | Student |
| GET | `/registrations/me` | My digital passes | Student |
| GET | `/events/{id}/registrants` | Event attendee list | Faculty / Admin |

## Announcements
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/announcements` | List official notices | Authenticated |
| POST | `/announcements` | Publish announcement | Admin |
| DELETE | `/announcements/{id}` | Delete announcement | Admin |

## Admin
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | `/admin/users` | List all accounts | Admin |
| PATCH | `/admin/users/{id}/status` | Toggle ACTIVE / SUSPENDED | Admin |
| GET | `/admin/activity` | Audit timeline | Admin |
