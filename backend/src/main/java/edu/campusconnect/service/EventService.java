package edu.campusconnect.service;

import edu.campusconnect.model.Event;
import edu.campusconnect.repository.EventRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.NoSuchElementException;

@Service
public class EventService {
    private final EventRepository eventRepo;

    public EventService(EventRepository eventRepo) {
        this.eventRepo = eventRepo;
    }

    public List<Event> listEvents(Event.Category category) {
        if (category != null) {
            return eventRepo.findByCategoryOrderByEventDateAsc(category);
        }
        return eventRepo.findAllByOrderByEventDateAsc();
    }

    public Event getById(Long id) {
        return eventRepo.findById(id)
                .orElseThrow(() -> new NoSuchElementException("Event not found: " + id));
    }

    public Event create(Event event) {
        return eventRepo.save(event);
    }

    public Event update(Long id, Event incoming) {
        Event existing = getById(id);
        existing.setTitle(incoming.getTitle());
        existing.setCategory(incoming.getCategory());
        existing.setEventDate(incoming.getEventDate());
        existing.setEventTime(incoming.getEventTime());
        existing.setVenue(incoming.getVenue());
        existing.setCapacity(incoming.getCapacity());
        existing.setDescription(incoming.getDescription());
        return eventRepo.save(existing);
    }

    public void delete(Long id) {
        if (!eventRepo.existsById(id)) {
            throw new NoSuchElementException("Event not found: " + id);
        }
        eventRepo.deleteById(id);
    }
}
