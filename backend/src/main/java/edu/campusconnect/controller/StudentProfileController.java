package edu.campusconnect.controller;

import edu.campusconnect.dto.AuthResponse;
import edu.campusconnect.model.User;
import edu.campusconnect.repository.UserRepository;
import jakarta.validation.constraints.NotBlank;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/students")
public class StudentProfileController {
    private final UserRepository userRepo;

    public StudentProfileController(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public record ProfileUpdateRequest(@NotBlank String fullName, String department, String rollOrStaffId) {}

    @GetMapping("/{id}/profile")
    public ResponseEntity<AuthResponse> getProfile(@PathVariable Long id) {
        return userRepo.findById(id)
                .map(u -> ResponseEntity.ok(AuthResponse.from(u, "Profile loaded.")))
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/profile")
    public ResponseEntity<AuthResponse> updateProfile(@PathVariable Long id, @RequestBody ProfileUpdateRequest req) {
        return userRepo.findById(id).map(u -> {
            u.setFullName(req.fullName().trim());
            u.setDepartment(req.department());
            u.setRollOrStaffId(req.rollOrStaffId());
            User saved = userRepo.save(u);
            return ResponseEntity.ok(AuthResponse.from(saved, "Profile updated."));
        }).orElse(ResponseEntity.notFound().build());
    }
}
