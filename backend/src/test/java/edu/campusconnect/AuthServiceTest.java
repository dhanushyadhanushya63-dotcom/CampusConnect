package edu.campusconnect;

import edu.campusconnect.dto.LoginRequest;
import edu.campusconnect.dto.RegisterRequest;
import edu.campusconnect.model.User;
import edu.campusconnect.repository.UserRepository;
import edu.campusconnect.service.AuthService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import java.util.Optional;
import static org.junit.jupiter.api.Assertions.*;

class AuthServiceTest {
    @Test
    void registerRejectsDuplicateEmail() {
        UserRepository repo = Mockito.mock(UserRepository.class);
        Mockito.when(repo.existsByEmailIgnoreCase("dup@campusconnect.edu")).thenReturn(true);
        AuthService service = new AuthService(repo);

        RegisterRequest req = new RegisterRequest("Test", "dup@campusconnect.edu", "secret12", User.Role.STUDENT, "CSE", "CC01");
        assertThrows(IllegalArgumentException.class, () -> service.register(req));
    }

    @Test
    void loginRejectsSuspendedAccount() {
        UserRepository repo = Mockito.mock(UserRepository.class);
        User suspended = new User();
        suspended.setEmail("blocked@campusconnect.edu");
        suspended.setPasswordHash(new BCryptPasswordEncoder().encode("secret12"));
        suspended.setStatus(User.Status.SUSPENDED);
        Mockito.when(repo.findByEmailIgnoreCase("blocked@campusconnect.edu")).thenReturn(Optional.of(suspended));

        AuthService service = new AuthService(repo);
        assertThrows(IllegalStateException.class, () -> service.login(new LoginRequest("blocked@campusconnect.edu", "secret12")));
    }
}
