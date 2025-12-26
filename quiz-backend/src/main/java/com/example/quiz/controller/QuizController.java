package com.example.quiz.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import com.example.quiz.model.*;
import com.example.quiz.repository.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class QuizController {
    @Autowired private QuizAttemptRepository attemptRepo;

    @PostMapping("/submit")
    public ResponseEntity<QuizAttempt> submitQuiz(@RequestBody QuizAttempt attempt) {
        QuizAttempt saved = attemptRepo.save(attempt);
        return ResponseEntity.ok(saved);
    }
}
