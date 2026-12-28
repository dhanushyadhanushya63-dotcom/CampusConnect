package edu.campusconnect.dto;

import edu.campusconnect.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RegisterRequest(
    @NotBlank(message = "Full name is required")
    @Size(max = 120)
    String fullName,

    @Email(message = "Enter a valid college email")
    @NotBlank(message = "Email is required")
    String email,

    @NotBlank(message = "Password is required")
    @Size(min = 6, max = 100, message = "Password must be at least 6 characters")
    String password,

    User.Role role,
    String department,
    String rollOrStaffId
) {}
