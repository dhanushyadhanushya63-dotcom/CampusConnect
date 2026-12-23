package edu.campusconnect.repository;

import edu.campusconnect.model.Event;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findAllByOrderByEventDateAsc();
    List<Event> findByCategoryOrderByEventDateAsc(Event.Category category);
}
