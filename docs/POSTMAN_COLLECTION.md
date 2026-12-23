# Postman API Testing Guide

## Environment Variables
- `baseUrl`: `http://localhost:8080/api/v1`
- `token`: JWT returned by `/auth/login`

## Sample Requests

### 1. Create Event (`POST {{baseUrl}}/events`)
```json
{
  "title": "Cloud & DevOps Bootcamp",
  "category": "Workshop",
  "eventDate": "2027-02-15",
  "eventTime": "10:00 AM",
  "venue": "Seminar Hall B",
  "capacity": 80,
  "description": "Hands-on intro to Docker, CI/CD, and cloud hosting."
}
```

### 2. Register Student (`POST {{baseUrl}}/events/1/register`)
Expected response: `201 Created` with unique `passCode`.

### 3. Publish Announcement (`POST {{baseUrl}}/announcements`)
```json
{
  "title": "Project Review Schedule",
  "body": "Final project demo starts at 9:30 AM in Lab 2.",
  "priority": "URGENT",
  "audience": "Students"
}
```
