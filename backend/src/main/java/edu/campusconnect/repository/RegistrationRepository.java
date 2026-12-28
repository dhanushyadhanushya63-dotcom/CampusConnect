package edu.campusconnect.repository;

import edu.campusconnect.model.Registration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    List<Registration> findByEventIdOrderByRegisteredAtDesc(Long eventId);
    List<Registration> findByStudentIdOrderByRegisteredAtDesc(Long studentId);
    Optional<Registration> findByEventIdAndStudentId(Long eventId, Long studentId);
    boolean existsByEventIdAndStudentId(Long eventId, Long studentId);
    long countByEventId(Long eventId);
}
