package edu.campusconnect.controller;

import edu.campusconnect.model.Registration;
import edu.campusconnect.service.RegistrationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class RegistrationController {
    private final RegistrationService registrationService;

    public RegistrationController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @PostMapping("/events/{eventId}/register")
    public ResponseEntity<Registration> register(
            @PathVariable Long eventId,
            @RequestParam Long studentId) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(registrationService.registerStudent(eventId, studentId));
    }

    @GetMapping("/events/{eventId}/registrants")
    public List<Registration> listRegistrants(@PathVariable Long eventId) {
        return registrationService.getByEvent(eventId);
    }

    @GetMapping("/students/{studentId}/registrations")
    public List<Registration> listStudentPasses(@PathVariable Long studentId) {
        return registrationService.getByStudent(studentId);
    }
}
