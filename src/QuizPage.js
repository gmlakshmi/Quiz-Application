// QuizPage.jsx

import React, { useState } from "react";
import {
  Card, CardContent, Typography,
  RadioGroup, FormControlLabel, Radio,
  Button, Box
} from "@mui/material";

// Sample quiz data
const quizQuestions = [
  {
    id: 1,
    text: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Rome"],
    answer: "Paris"
  },
  {
    id: 2,
    text: "Largest planet in our solar system?",
    options: ["Earth", "Venus", "Jupiter", "Saturn"],
    answer: "Jupiter"
  },
  {
    id: 3,
    text: "Fastest land animal?",
    options: ["Lion", "Cheetah", "Horse", "Elephant"],
    answer: "Cheetah"
  }
];

const QuestionCard = ({ question, selected, onSelect }) => (
  <Card sx={{ margin: 2 }}>
    <CardContent>
      <Typography variant="h6" sx={{ mb: 2 }}>{question.text}</Typography>
      <RadioGroup value={selected} onChange={onSelect}>
        {question.options.map(opt => (
          <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
        ))}
      </RadioGroup>
    </CardContent>
  </Card>
);

const ResultPage = ({ answers }) => {
  let score = 0;
  quizQuestions.forEach((q, idx) => {
    if (answers[idx] === q.answer) score += 1;
  });

  return (
    <Box sx={{ mt: 3, textAlign: "center" }}>
      <Typography variant="h5" color="primary">Your Score: {score} / {quizQuestions.length}</Typography>
      <Box sx={{ mt: 2 }}>
        {quizQuestions.map((q, idx) => (
          <Card key={q.id} sx={{ mb: 2, background: answers[idx] === q.answer ? "#e0ffe0" : "#ffe0e0" }}>
            <CardContent>
              <Typography variant="subtitle1">{q.text}</Typography>
              <Typography>
                Your Answer: <b>{answers[idx] || "Not answered"}</b><br />
                Correct Answer: <b>{q.answer}</b>
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

const QuizPage = () => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qIdx) => (e) => {
    setAnswers({ ...answers, [qIdx]: e.target.value });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <Box sx={{ maxWidth: 600, margin: "auto", pt: 4 }}>
      <Typography variant="h4" align="center" color="secondary" gutterBottom>
        Quiz Time!
      </Typography>
      {!submitted ? (
        <>
          {quizQuestions.map((question, idx) => (
            <QuestionCard
              key={question.id}
              question={question}
              selected={answers[idx] || ""}
              onSelect={handleSelect(idx)}
            />
          ))}
          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleSubmit}
              disabled={Object.keys(answers).length !== quizQuestions.length}
            >
              Submit Answers
            </Button>
          </Box>
        </>
      ) : (
        <ResultPage answers={answers} />
      )}
    </Box>
  );
};

export default QuizPage;