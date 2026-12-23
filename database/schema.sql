-- CampusConnect MySQL Database Schema
CREATE DATABASE IF NOT EXISTS campusconnect;
USE campusconnect;

CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('STUDENT','FACULTY','ADMIN') NOT NULL DEFAULT 'STUDENT',
  department VARCHAR(100),
  roll_or_staff_id VARCHAR(50),
  status ENUM('ACTIVE','SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE events (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  category ENUM('Tech','Workshop','Cultural','Sports') NOT NULL,
  event_date DATE NOT NULL,
  event_time VARCHAR(30) NOT NULL,
  venue VARCHAR(140) NOT NULL,
  capacity INT NOT NULL DEFAULT 80,
  description TEXT,
  organizer_id BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_events_org FOREIGN KEY (organizer_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE registrations (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  event_id BIGINT NOT NULL,
  student_id BIGINT NOT NULL,
  pass_code VARCHAR(40) NOT NULL UNIQUE,
  registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_event_student (event_id, student_id),
  CONSTRAINT fk_reg_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
  CONSTRAINT fk_reg_student FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE announcements (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(180) NOT NULL,
  body TEXT NOT NULL,
  priority ENUM('URGENT','EVENT','GENERAL') NOT NULL DEFAULT 'GENERAL',
  audience VARCHAR(40) NOT NULL DEFAULT 'All Users',
  author_id BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_notice_author FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE SET NULL
);
