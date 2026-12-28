package edu.campusconnect.dto;

import edu.campusconnect.model.User;

public record AuthResponse(
    Long id,
    String fullName,
    String email,
    User.Role role,
    User.Status status,
    String department,
    String rollOrStaffId,
    String message
) {
    public static AuthResponse from(User user, String message) {
        return new AuthResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole(),
            user.getStatus(),
            user.getDepartment(),
            user.getRollOrStaffId(),
            message
        );
    }
}
