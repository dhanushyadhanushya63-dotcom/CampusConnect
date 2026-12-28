package edu.campusconnect.controller;

import edu.campusconnect.model.Announcement;
import jakarta.validation.Valid;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/announcements")
public class AnnouncementController {
    private final JpaRepository<Announcement, Long> repo;

    public AnnouncementController(JpaRepository<Announcement, Long> repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Announcement> listAnnouncements() {
        return repo.findAll();
    }

    @PostMapping
    public ResponseEntity<Announcement> createAnnouncement(@Valid @RequestBody Announcement notice) {
        return ResponseEntity.status(HttpStatus.CREATED).body(repo.save(notice));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAnnouncement(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
