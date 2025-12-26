package com.example.quiz.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.quiz.model.QuizAttempt;

public interface QuizAttemptRepository extends JpaRepository<QuizAttempt, Long> {

	@SuppressWarnings("unchecked")
	QuizAttempt save(QuizAttempt attempt);}
