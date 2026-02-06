package com.example.banking.controller;

import com.example.banking.dto.LoginRequest;
import com.example.banking.dto.RegisterRequest;
import com.example.banking.entity.User;
import com.example.banking.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepo;

    public AuthController(UserRepository userRepo) {
        this.userRepo = userRepo;
    }

    @PostMapping("/register")
    public Map<String, Object> register(@RequestBody RegisterRequest req) {
        if (req.getUsername() == null || req.getUsername().isBlank()) {
            return Map.of("ok", false, "message", "Username required");
        }
        if (req.getPassword() == null || req.getPassword().isBlank()) {
            return Map.of("ok", false, "message", "Password required");
        }
        if (!req.getPassword().equals(req.getConfirmPassword())) {
            return Map.of("ok", false, "message", "Password and Confirm Password not match");
        }
        if (userRepo.existsByUsername(req.getUsername())) {
            return Map.of("ok", false, "message", "Username already exist");
        }

        userRepo.save(new User(null, req.getUsername(), req.getPassword()));
        return Map.of("ok", true, "message", "Registered successfully");
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody LoginRequest req) {
        var userOpt = userRepo.findByUsername(req.getUsername());
        if (userOpt.isEmpty()) {
            return Map.of("ok", false, "message", "Invalid username");
        }
        User user = userOpt.get();
        if (!user.getPassword().equals(req.getPassword())) {
            return Map.of("ok", false, "message", "Invalid password");
        }
        return Map.of("ok", true, "message", "Login successful", "username", user.getUsername());
    }

    @GetMapping("/profile/{username}")
    public Map<String, Object> profile(@PathVariable String username) {
        var userOpt = userRepo.findByUsername(username);
        if (userOpt.isEmpty()) {
            return Map.of("ok", false, "message", "User not found");
        }
        return Map.of("ok", true, "username", userOpt.get().getUsername());
    }
}
