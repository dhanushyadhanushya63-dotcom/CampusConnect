package edu.campusconnect.controller;

import edu.campusconnect.model.Event;
import edu.campusconnect.repository.EventRepository;
import edu.campusconnect.repository.RegistrationRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/stats")
public class EventStatsController {
    private final EventRepository eventRepo;
    private final RegistrationRepository registrationRepo;

    public EventStatsController(EventRepository eventRepo, RegistrationRepository registrationRepo) {
        this.eventRepo = eventRepo;
        this.registrationRepo = registrationRepo;
    }

    @GetMapping("/registrations-by-category")
    public Map<String, Long> registrationsByCategory() {
        Map<String, Long> totals = new LinkedHashMap<>();
        for (Event.Category cat : Event.Category.values()) {
            totals.put(cat.name(), 0L);
        }
        List<Event> events = eventRepo.findAll();
        for (Event event : events) {
            long count = registrationRepo.countByEventId(event.getId());
            totals.merge(event.getCategory().name(), count, Long::sum);
        }
        return totals;
    }
}
