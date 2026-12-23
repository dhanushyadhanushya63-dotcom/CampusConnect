package edu.campusconnect.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDate;

@Entity
@Table(name = "events")
public class Event {
    public enum Category { Tech, Workshop, Cultural, Sports }

    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank @Column(nullable = false, length = 180)
    private String title;

    @Enumerated(EnumType.STRING) @Column(nullable = false)
    private Category category = Category.Tech;

    @Column(name = "event_date", nullable = false)
    private LocalDate eventDate;

    @NotBlank @Column(name = "event_time", nullable = false, length = 30)
    private String eventTime;

    @NotBlank @Column(nullable = false, length = 140)
    private String venue;

    @Min(10) @Column(nullable = false)
    private int capacity = 80;

    @Column(columnDefinition = "TEXT")
    private String description;

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public Category getCategory() { return category; }
    public void setCategory(Category category) { this.category = category; }
    public LocalDate getEventDate() { return eventDate; }
    public void setEventDate(LocalDate eventDate) { this.eventDate = eventDate; }
    public String getEventTime() { return eventTime; }
    public void setEventTime(String eventTime) { this.eventTime = eventTime; }
    public String getVenue() { return venue; }
    public void setVenue(String venue) { this.venue = venue; }
    public int getCapacity() { return capacity; }
    public void setCapacity(int capacity) { this.capacity = capacity; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
