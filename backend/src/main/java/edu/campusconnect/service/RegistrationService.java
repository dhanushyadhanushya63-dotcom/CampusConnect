package edu.campusconnect.service;

import edu.campusconnect.model.Event;
import edu.campusconnect.model.Registration;
import edu.campusconnect.repository.EventRepository;
import edu.campusconnect.repository.RegistrationRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.security.SecureRandom;
import java.time.Year;
import java.util.List;
import java.util.NoSuchElementException;

@Service
public class RegistrationService {
    private final RegistrationRepository regRepo;
    private final EventRepository eventRepo;
    private final SecureRandom random = new SecureRandom();

    public RegistrationService(RegistrationRepository regRepo, EventRepository eventRepo) {
        this.regRepo = regRepo;
        this.eventRepo = eventRepo;
    }

    @Transactional
    public Registration registerStudent(Long eventId, Long studentId) {
        Event event = eventRepo.findById(eventId)
                .orElseThrow(() -> new NoSuchElementException("Event not found: " + eventId));
        if (regRepo.existsByEventIdAndStudentId(eventId, studentId)) {
            throw new IllegalArgumentException("Student is already registered for this event.");
        }
        long currentCount = regRepo.countByEventId(eventId);
        if (currentCount >= event.getCapacity()) {
            throw new IllegalStateException("This event has reached full capacity.");
        }
        Registration reg = new Registration();
        reg.setEventId(eventId);
        reg.setStudentId(studentId);
        reg.setPassCode(generatePassCode(eventId));
        return regRepo.save(reg);
    }

    public List<Registration> getByEvent(Long eventId) {
        return regRepo.findByEventIdOrderByRegisteredAtDesc(eventId);
    }

    public List<Registration> getByStudent(Long studentId) {
        return regRepo.findByStudentIdOrderByRegisteredAtDesc(studentId);
    }

    private String generatePassCode(Long eventId) {
        int suffix = 1000 + random.nextInt(9000);
        return "CC-" + Year.now().getValue() + "-" + eventId + suffix;
    }
}
