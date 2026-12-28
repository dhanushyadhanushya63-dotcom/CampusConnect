package edu.campusconnect.config;

import edu.campusconnect.model.Announcement;
import edu.campusconnect.model.Event;
import edu.campusconnect.repository.AnnouncementRepository;
import edu.campusconnect.repository.EventRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDate;

@Configuration
public class DataInitializer {
    @Bean
    CommandLineRunner seedSampleData(EventRepository eventRepo, AnnouncementRepository noticeRepo) {
        return args -> {
            if (eventRepo.count() == 0) {
                Event e1 = new Event();
                e1.setTitle("AI & Full-Stack Hackathon 2027");
                e1.setCategory(Event.Category.Tech);
                e1.setEventDate(LocalDate.of(2027, 1, 18));
                e1.setEventTime("09:30 AM");
                e1.setVenue("Main Auditorium");
                e1.setCapacity(100);
                e1.setDescription("24-hour team hackathon solving real campus problems.");
                eventRepo.save(e1);

                Event e2 = new Event();
                e2.setTitle("Spring Boot REST API Workshop");
                e2.setCategory(Event.Category.Workshop);
                e2.setEventDate(LocalDate.of(2027, 1, 22));
                e2.setEventTime("02:00 PM");
                e2.setVenue("Innovation Lab 3");
                e2.setCapacity(60);
                e2.setDescription("Hands-on workshop building REST APIs with Spring Boot and MySQL.");
                eventRepo.save(e2);
            }

            if (noticeRepo.count() == 0) {
                Announcement n1 = new Announcement();
                n1.setTitle("Internal Exam Timetable Updated");
                n1.setBody("Revised schedule for Semester 6 internal assessments is now available.");
                n1.setPriority(Announcement.Priority.URGENT);
                n1.setAudience("Students");
                noticeRepo.save(n1);
            }
        };
    }
}
