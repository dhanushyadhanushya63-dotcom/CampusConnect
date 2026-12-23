-- CampusConnect Sample Seed Data
USE campusconnect;

INSERT INTO users (full_name, email, password_hash, role, department, roll_or_staff_id, status) VALUES
  ('Dhanush Kumar', 'dhanush@campusconnect.edu', '$2a$10$demoPlaceholderHash001', 'STUDENT', 'CSE', 'CC24CSE018', 'ACTIVE'),
  ('Dr. Meenakshi S', 'meenakshi@campusconnect.edu', '$2a$10$demoPlaceholderHash002', 'FACULTY', 'CSE', 'FAC-CSE-012', 'ACTIVE'),
  ('Arvind Raj', 'admin@campusconnect.edu', '$2a$10$demoPlaceholderHash003', 'ADMIN', 'Administration', 'ADM-001', 'ACTIVE');

INSERT INTO events (title, category, event_date, event_time, venue, capacity, description, organizer_id) VALUES
  ('AI & Full-Stack Hackathon 2027', 'Tech', '2027-01-18', '09:30 AM', 'Main Auditorium', 100, '24-hour team hackathon solving real campus problems.', 2),
  ('Spring Boot REST API Workshop', 'Workshop', '2027-01-22', '02:00 PM', 'Innovation Lab 3', 60, 'Hands-on session building REST APIs with Spring Boot and MySQL.', 2),
  ('Rhythm & Lights Cultural Night', 'Cultural', '2027-01-29', '05:30 PM', 'Open Air Theatre', 250, 'Annual cultural showcase with bands, dance, and short films.', 2),
  ('Inter-Dept Futsal Championship', 'Sports', '2027-02-04', '04:00 PM', 'College Turf Arena', 80, 'Knockout 5-a-side futsal tournament across departments.', 2);

INSERT INTO announcements (title, body, priority, audience, author_id) VALUES
  ('Internal Exam Timetable Updated', 'Revised schedule for Semester 6 internal assessments is now live.', 'URGENT', 'Students', 3),
  ('Hackathon Team Size Confirmation', 'Teams of 2 to 4 students may register before January 15.', 'EVENT', 'All Users', 2),
  ('Library Extended Hours', 'Central library remains open until 9:00 PM on weekdays.', 'GENERAL', 'All Users', 3);
