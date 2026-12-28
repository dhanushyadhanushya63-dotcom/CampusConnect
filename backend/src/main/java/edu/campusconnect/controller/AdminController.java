package edu.campusconnect.controller;

import edu.campusconnect.model.User;
import edu.campusconnect.repository.AnnouncementRepository;
import edu.campusconnect.repository.EventRepository;
import edu.campusconnect.repository.RegistrationRepository;
import edu.campusconnect.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/admin")
public class AdminController {
    private final UserRepository userRepo;
    private final EventRepository eventRepo;
    private final AnnouncementRepository announcementRepo;
    private final RegistrationRepository registrationRepo;

    public AdminController(
            UserRepository userRepo,
            EventRepository eventRepo,
            AnnouncementRepository announcementRepo,
            RegistrationRepository registrationRepo) {
        this.userRepo = userRepo;
        this.eventRepo = eventRepo;
        this.announcementRepo = announcementRepo;
        this.registrationRepo = registrationRepo;
    }

    @GetMapping("/stats")
    public Map<String, Long> stats() {
        return Map.of(
                "totalUsers", userRepo.count(),
                "activeUsers", userRepo.countByStatus(User.Status.ACTIVE),
                "suspendedUsers", userRepo.countByStatus(User.Status.SUSPENDED),
                "totalEvents", eventRepo.count(),
                "totalAnnouncements", announcementRepo.count(),
                "totalRegistrations", registrationRepo.count()
        );
    }

    @GetMapping("/users")
    public List<User> listUsers() {
        return userRepo.findAll();
    }

    @PatchMapping("/users/{id}/status")
    public ResponseEntity<User> toggleStatus(@PathVariable Long id, @RequestParam User.Status status) {
        return userRepo.findById(id).map(user -> {
            user.setStatus(status);
            return ResponseEntity.ok(userRepo.save(user));
        }).orElse(ResponseEntity.notFound().build());
    }
}
