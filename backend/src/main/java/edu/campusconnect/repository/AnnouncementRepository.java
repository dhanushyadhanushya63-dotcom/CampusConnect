package edu.campusconnect.repository;

import edu.campusconnect.model.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {
    List<Announcement> findAllByOrderByCreatedAtDesc();
    List<Announcement> findByPriorityOrderByCreatedAtDesc(Announcement.Priority priority);
}
