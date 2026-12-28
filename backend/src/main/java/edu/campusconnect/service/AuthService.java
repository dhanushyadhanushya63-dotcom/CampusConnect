package edu.campusconnect.service;

import edu.campusconnect.dto.AuthResponse;
import edu.campusconnect.dto.LoginRequest;
import edu.campusconnect.dto.RegisterRequest;
import edu.campusconnect.model.User;
import edu.campusconnect.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {
    private final UserRepository userRepo;
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public AuthService(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    public AuthResponse register(RegisterRequest req) {
        String normalizedEmail = req.email().trim().toLowerCase();
        if (userRepo.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new IllegalArgumentException("An account with this email already exists.");
        }
        User user = new User();
        user.setFullName(req.fullName().trim());
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(req.role() != null ? req.role() : User.Role.STUDENT);
        user.setStatus(User.Status.ACTIVE);
        user.setDepartment(req.department());
        user.setRollOrStaffId(req.rollOrStaffId());
        User saved = userRepo.save(user);
        return AuthResponse.from(saved, "Account created successfully.");
    }

    public AuthResponse login(LoginRequest req) {
        User user = userRepo.findByEmailIgnoreCase(req.email().trim())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
        if (user.getStatus() == User.Status.SUSPENDED) {
            throw new IllegalStateException("This account is suspended. Contact the administrator.");
        }
        if (!passwordEncoder.matches(req.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid email or password.");
        }
        return AuthResponse.from(user, "Login successful.");
    }
}
