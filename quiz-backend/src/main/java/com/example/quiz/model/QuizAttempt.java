package com.example.quiz.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class QuizAttempt {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;
    private int score;
    private String answersJson;

    // Constructors
    public QuizAttempt() {}

    public QuizAttempt(Long id, Long userId, int score, String answersJson) {
        this.id = id;
        this.userId = userId;
        this.score = score;
        this.answersJson = answersJson;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public Long getUserId() {
        return userId;
    }
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    public int getScore() {
        return score;
    }
    public void setScore(int score) {
        this.score = score;
    }
    public String getAnswersJson() {
        return answersJson;
    }
    public void setAnswersJson(String answersJson) {
        this.answersJson = answersJson;
    }
}
