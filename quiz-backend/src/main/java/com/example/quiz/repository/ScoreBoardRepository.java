package com.example.quiz.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.quiz.model.ScoreBoard;

public interface ScoreBoardRepository extends JpaRepository<ScoreBoard, Long> {
    // Optionally custom queries, for now - default is enough
}
