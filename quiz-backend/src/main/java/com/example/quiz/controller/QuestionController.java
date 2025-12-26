package com.example.quiz.controller;

import com.example.quiz.model.Question;
import com.example.quiz.service.QuestionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin/questions")

@CrossOrigin(origins = "http://localhost:3000")
public class QuestionController {

    @Autowired
    private QuestionService questionService;

    // Get all questions
    @GetMapping
    public List<Question> getAllQuestions() {
        return questionService.getAllQuestions();
    }

    // Get single question
    @GetMapping("/{id}")
    public Question getQuestionById(@PathVariable Long id) {
        return questionService.getQuestionById(id);
    }

    // Create question
    @PostMapping
    public Question addQuestion(@RequestBody Question question) {
        return questionService.saveQuestion(question);
    }

    
    @PutMapping("/{id}")
    public Question updateQuestion(@PathVariable Long id, @RequestBody Question question) {
        return questionService.updateQuestion(id, question);
    }

    // Delete question
    @DeleteMapping("/{id}")
    public void deleteQuestion(@PathVariable Long id) {
        questionService.deleteQuestion(id);
    }

    // Get by category
    @GetMapping("/by-category")
    public List<Question> getQuestionsByCategory(@RequestParam String category) {
        return questionService.getQuestionsByCategory(category);
    }

    // Get by type
    @GetMapping("/by-type")
    public List<Question> getQuestionsByType(@RequestParam String type) {
        return questionService.getQuestionsByType(type);
    }

    // Get by category and type
    @GetMapping("/search")
    public List<Question> searchByCategoryAndType(@RequestParam String category, @RequestParam String type) {
        return questionService.getQuestionsByCategoryAndType(category, type);
    }
}
