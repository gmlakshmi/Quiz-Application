package com.example.quiz.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.quiz.model.ScoreBoard;
import com.example.quiz.repository.ScoreBoardRepository;

import java.util.List;

@RestController
@RequestMapping("/api/scores")
@CrossOrigin // Optional, if you run frontend & backend in diff ports locally
public class ScoreBoardController {

    @Autowired
    private ScoreBoardRepository scoreBoardRepo;

    // API to save a score (POST)
    @PostMapping
    public ScoreBoard addScore(@RequestBody ScoreBoard scoreBoard) {
        return scoreBoardRepo.save(scoreBoard);
    }

    // API to list all scores (GET)
    @GetMapping
    public List<ScoreBoard> getAllScores() {
        return scoreBoardRepo.findAll();
    }
}
