package com.example.quiz.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.quiz.model.User;
import com.example.quiz.repository.UserRepository;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {

    @Autowired
    private UserRepository userRepo;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody User user) {
        try {
            if (user.getEmail() == null || user.getPassword() == null || user.getName() == null) {
                System.out.println("❌ SIGNUP: Missing values!");
                return ResponseEntity.badRequest().body("Email, password and name are required!");
            }
            user.setEmail(user.getEmail().toLowerCase().trim());
            user.setPassword(user.getPassword().trim());
            user.setName(user.getName().trim());

            User saved = userRepo.save(user);
            System.out.println("✅ SIGNUP SUCCESS: " + saved.getEmail());
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            System.out.println("❌ SIGNUP ERROR:");
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Signup failed!");
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
        try {
            if (user.getEmail() == null || user.getPassword() == null) {
                System.out.println("❌ LOGIN: Missing values!");
                return ResponseEntity.badRequest().body("Email and password are required!");
            }
            String inputEmail = user.getEmail().toLowerCase().trim();
            String inputPassword = user.getPassword().trim();

            System.out.println("\n========== LOGIN ATTEMPT ==========");
            System.out.println("Input Email: " + inputEmail + " | len:" + inputEmail.length());
            System.out.println("Input Password: " + inputPassword + " | len:" + inputPassword.length());

            User found = userRepo.findByEmail(inputEmail);

            if (found == null) {
                System.out.println("❌ USER NOT FOUND");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email!");
            }

            String dbPassword = found.getPassword() != null ? found.getPassword().trim() : "";

            System.out.println("DB Email: " + found.getEmail());
            System.out.println("DB Password: " + dbPassword + " | len:" + dbPassword.length());

            if (dbPassword.equals(inputPassword)) {
                System.out.println("✅ LOGIN SUCCESS");
                found.setPassword(null);
                return ResponseEntity.ok(found);
            } else {
                System.out.println("❌ PASSWORD MISMATCH");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid password!");
            }
        } catch (Exception e) {
            System.out.println("❌ LOGIN EXCEPTION:");
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Login error");
        }
    }
}
