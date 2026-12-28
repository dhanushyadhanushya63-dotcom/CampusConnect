package edu.campusconnect;

import edu.campusconnect.model.Event;
import edu.campusconnect.repository.EventRepository;
import edu.campusconnect.service.EventService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import java.time.LocalDate;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

class EventServiceTest {
    @Test
    void listEventsReturnsSortedEvents() {
        EventRepository repo = Mockito.mock(EventRepository.class);
        Event sample = new Event();
        sample.setTitle("Spring Boot Workshop");
        sample.setEventDate(LocalDate.of(2027, 1, 22));
        Mockito.when(repo.findAllByOrderByEventDateAsc()).thenReturn(List.of(sample));

        EventService service = new EventService(repo);
        List<Event> result = service.listEvents(null);
        assertEquals(1, result.size());
        assertEquals("Spring Boot Workshop", result.get(0).getTitle());
    }

    @Test
    void getByIdThrowsWhenMissing() {
        EventRepository repo = Mockito.mock(EventRepository.class);
        Mockito.when(repo.findById(999L)).thenReturn(Optional.empty());
        EventService service = new EventService(repo);
        assertThrows(NoSuchElementException.class, () -> service.getById(999L));
    }
}
