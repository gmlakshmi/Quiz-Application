import React, { useState } from "react";
import {
  Card, CardContent, Typography,
  RadioGroup, FormControlLabel, Radio,
  Button, Box
} from "@mui/material";

const allQuestions = [
  // Java - Objective
  { id: 1, category: "Java", qtype: "Objective", text: "Which keyword is used to inherit a class in Java?", options: ["extends", "implements", "import", "package"], answer: "extends" },
  { id: 2, category: "Java", qtype: "Objective", text: "Which method is the entry point in Java programs?", options: ["start()", "main()", "init()", "run()"], answer: "main()" },
  { id: 3, category: "Java", qtype: "Objective", text: "Which keyword is used for interface implementation?", options: ["implements", "extends", "interface", "package"], answer: "implements" },
  { id: 4, category: "Java", qtype: "Objective", text: "Which data type is NOT primitive?", options: ["boolean", "String", "int", "char"], answer: "String" },
  { id: 5, category: "Java", qtype: "Objective", text: "What is the default value of int?", options: ["0", "null", "1", "undefined"], answer: "0" },
  { id: 6, category: "Java", qtype: "Objective", text: "Which keyword is used for inheritance?", options: ["extends", "inherits", "interface", "super"], answer: "extends" },
  { id: 7, category: "Java", qtype: "Objective", text: "Which operator is used for object creation?", options: ["new", "create", "this", "object"], answer: "new" },
  { id: 8, category: "Java", qtype: "Objective", text: "What does JVM stand for?", options: ["Java Virtual Machine", "Java Variable Marker", "Joint Variable Machine", "None"], answer: "Java Virtual Machine" },
  { id: 9, category: "Java", qtype: "Objective", text: "What is superclass of all Java classes?", options: ["Object", "Class", "Super", "Base"], answer: "Object" },
  { id: 10, category: "Java", qtype: "Objective", text: "Which package contains Scanner class?", options: ["java.util", "java.io", "java.lang", "javax.swing"], answer: "java.util" },

  // Java - Fill in the blanks
  { id: 11, category: "Java", qtype: "Fill in the blanks", text: "In Java, ____ is used to define a constant value.", options: [], answer: "final" },
  { id: 12, category: "Java", qtype: "Fill in the blanks", text: "The default value of boolean in Java is ____.", options: [], answer: "false" },
  { id: 13, category: "Java", qtype: "Fill in the blanks", text: "Java uses ____ keyword to inherit a class.", options: [], answer: "extends" },
  { id: 14, category: "Java", qtype: "Fill in the blanks", text: "____ is the base class for all exceptions in Java.", options: [], answer: "Throwable" },
  { id: 15, category: "Java", qtype: "Fill in the blanks", text: "To print output in Java, we use ____ method.", options: [], answer: "println" },
  { id: 16, category: "Java", qtype: "Fill in the blanks", text: "Java source files use ____ extension.", options: [], answer: ".java" },
  { id: 17, category: "Java", qtype: "Fill in the blanks", text: "____ keyword is used for interface implementation.", options: [], answer: "implements" },
  { id: 18, category: "Java", qtype: "Fill in the blanks", text: "JVM stands for ____.", options: [], answer: "Java Virtual Machine" },
  { id: 19, category: "Java", qtype: "Fill in the blanks", text: "____ method is invoked at the start by JVM.", options: [], answer: "main" },
  { id: 20, category: "Java", qtype: "Fill in the blanks", text: "Java array index starts at ____.", options: [], answer: "0" },

  // C - Objective
  { id: 21, category: "C", qtype: "Objective", text: "What is the output type of printf in C?", options: ["int", "void", "char", "float"], answer: "int" },
  { id: 22, category: "C", qtype: "Objective", text: "Which symbol is used to denote preprocessor directives?", options: ["#", "$", "%", "@"], answer: "#" },
  { id: 23, category: "C", qtype: "Objective", text: "Which header file includes malloc?", options: ["stdlib.h", "stdio.h", "malloc.h", "conio.h"], answer: "stdlib.h" },
  { id: 24, category: "C", qtype: "Objective", text: "Default int value in C is?", options: ["0", "None", "null", "undefined"], answer: "0" },
  { id: 25, category: "C", qtype: "Objective", text: "Which function is used to read input?", options: ["scanf", "printf", "input", "getch"], answer: "scanf" },
  { id: 26, category: "C", qtype: "Objective", text: "Main entry point of C program?", options: ["main()", "entry()", "init()", "start()"], answer: "main()" },
  { id: 27, category: "C", qtype: "Objective", text: "Which operator is used for assignment?", options: ["=", "==", "+", ":"], answer: "=" },
  { id: 28, category: "C", qtype: "Objective", text: "Which function closes a file?", options: ["fclose", "close", "end", "stop"], answer: "fclose" },
  { id: 29, category: "C", qtype: "Objective", text: "What is the extension for C source files?", options: [".c", ".cpp", ".java", ".h"], answer: ".c" },
  { id: 30, category: "C", qtype: "Objective", text: "What is the logical AND operator?", options: ["&&", "&", "||", "|"], answer: "&&" },

  // C - Fill in the blanks
  { id: 31, category: "C", qtype: "Fill in the blanks", text: "The entry function in C is ____.", options: [], answer: "main" },
  { id: 32, category: "C", qtype: "Fill in the blanks", text: "To print output, C uses the ____ function.", options: [], answer: "printf" },
  { id: 33, category: "C", qtype: "Fill in the blanks", text: "C comment lines start with ____.", options: [], answer: "//" },
  { id: 34, category: "C", qtype: "Fill in the blanks", text: "Dynamic memory allocation is done using ____.", options: [], answer: "malloc" },
  { id: 35, category: "C", qtype: "Fill in the blanks", text: "Header files in C use ____ extension.", options: [], answer: ".h" },
  { id: 36, category: "C", qtype: "Fill in the blanks", text: "C arrays index starts from ____.", options: [], answer: "0" },
  { id: 37, category: "C", qtype: "Fill in the blanks", text: "Logical AND in C is denoted by ____.", options: [], answer: "&&" },
  { id: 38, category: "C", qtype: "Fill in the blanks", text: "____ symbol is used for assignment.", options: [], answer: "=" },
  { id: 39, category: "C", qtype: "Fill in the blanks", text: "The function to close a file is ____.", options: [], answer: "fclose" },
  { id: 40, category: "C", qtype: "Fill in the blanks", text: "To read input, we use ____ function.", options: [], answer: "scanf" },

  // Python - Objective
  { id: 41, category: "Python", qtype: "Objective", text: "Which function is used to display text in Python?", options: ["echo", "cout", "print", "display"], answer: "print" },
  { id: 42, category: "Python", qtype: "Objective", text: "Index of first element in Python list?", options: ["0", "1", "-1", "None"], answer: "0" },
  { id: 43, category: "Python", qtype: "Objective", text: "Which symbol denotes comments in Python?", options: ["#", "//", "/*", "--"], answer: "#" },
  { id: 44, category: "Python", qtype: "Objective", text: "Which method adds element to a list?", options: ["append()", "add()", "insert()", "push()"], answer: "append()" },
  { id: 45, category: "Python", qtype: "Objective", text: "Python is ____ typed language.", options: ["dynamically", "statically", "weakly", "None"], answer: "dynamically" },
  { id: 46, category: "Python", qtype: "Objective", text: "Which keyword defines a function?", options: ["def", "function", "define", "func"], answer: "def" },
  { id: 47, category: "Python", qtype: "Objective", text: "Which data type in Python is immutable?", options: ["tuple", "list", "dict", "set"], answer: "tuple" },
  { id: 48, category: "Python", qtype: "Objective", text: "Which method removes last item from list?", options: ["pop()", "remove()", "delete()", "discard()"], answer: "pop()" },
  { id: 49, category: "Python", qtype: "Objective", text: "Which module is used for regular expressions?", options: ["re", "regex", "reg", "express"], answer: "re" },
  { id: 50, category: "Python", qtype: "Objective", text: "What is output type of len() function?", options: ["int", "float", "str", "bool"], answer: "int" },

  // Python - Fill in the blanks
  { id: 51, category: "Python", qtype: "Fill in the blanks", text: "To define a function, use ____ keyword.", options: [], answer: "def" },
  { id: 52, category: "Python", qtype: "Fill in the blanks", text: "Python comment lines start with ____.", options: [], answer: "#" },
  { id: 53, category: "Python", qtype: "Fill in the blanks", text: "The method to add list element is ____.", options: [], answer: "append" },
  { id: 54, category: "Python", qtype: "Fill in the blanks", text: "Boolean True value in Python is ____.", options: [], answer: "True" },
  { id: 55, category: "Python", qtype: "Fill in the blanks", text: "____ function displays output in Python.", options: [], answer: "print" },
  { id: 56, category: "Python", qtype: "Fill in the blanks", text: "Python file extension is ____.", options: [], answer: ".py" },
  { id: 57, category: "Python", qtype: "Fill in the blanks", text: "Tuple data type in Python is ____.", options: [], answer: "immutable" },
  { id: 58, category: "Python", qtype: "Fill in the blanks", text: "Python lists index starts at ____.", options: [], answer: "0" },
  { id: 59, category: "Python", qtype: "Fill in the blanks", text: "Regular expression module in Python is ____.", options: [], answer: "re" },
  { id: 60, category: "Python", qtype: "Fill in the blanks", text: "To remove last item from list use ____ method.", options: [], answer: "pop" },

  // C++ - Objective
  { id: 61, category: "C++", qtype: "Objective", text: "Which operator is used for pointer dereferencing?", options: ["*", "&", "@", "#"], answer: "*" },
  { id: 62, category: "C++", qtype: "Objective", text: "Object oriented feature supported by C++?", options: ["Encapsulation", "Inheritance", "Polymorphism", "All"], answer: "All" },
  { id: 63, category: "C++", qtype: "Objective", text: "What is the extension for C++ files?", options: [".cpp", ".c", ".h", ".java"], answer: ".cpp" },
  { id: 64, category: "C++", qtype: "Objective", text: "Which keyword creates object in C++?", options: ["new", "object", "create", "class"], answer: "new" },
  { id: 65, category: "C++", qtype: "Objective", text: "Which header is for I/O stream in C++?", options: ["iostream", "stdio.h", "conio.h", "stdlib.h"], answer: "iostream" },
  { id: 66, category: "C++", qtype: "Objective", text: "What does 'cout' print to?", options: ["Console", "File", "Memory", "Editor"], answer: "Console" },
  { id: 67, category: "C++", qtype: "Objective", text: "Inheritance in C++ is achieved using ____.", options: ["public", "extends", "implements", "inherits"], answer: "public" },
  { id: 68, category: "C++", qtype: "Objective", text: "Polymorphism allows ____.", options: ["Multiple forms", "One form", "No forms", "Static only"], answer: "Multiple forms" },
  { id: 69, category: "C++", qtype: "Objective", text: "Which access specifier provides public access?", options: ["public", "private", "protected", "static"], answer: "public" },
  { id: 70, category: "C++", qtype: "Objective", text: "Which symbol is NOT valid for C++ comments?", options: ["#", "//", "/*", "*/"], answer: "#" },

  // C++ - Fill in the blanks
  { id: 71, category: "C++", qtype: "Fill in the blanks", text: "The extension for C++ source files is ____.", options: [], answer: ".cpp" },
  { id: 72, category: "C++", qtype: "Fill in the blanks", text: "To print output in C++, we use ____.", options: [], answer: "cout" },
  { id: 73, category: "C++", qtype: "Fill in the blanks", text: "Object oriented programming in C++ supports ____.", options: [], answer: "inheritance" },
  { id: 74, category: "C++", qtype: "Fill in the blanks", text: "Dynamic memory allocation in C++ uses ____ operator.", options: [], answer: "new" },
  { id: 75, category: "C++", qtype: "Fill in the blanks", text: "C++ comments start with ____.", options: [], answer: "//" },
  { id: 76, category: "C++", qtype: "Fill in the blanks", text: "____ keyword is used for access outside class.", options: [], answer: "public" },
  { id: 77, category: "C++", qtype: "Fill in the blanks", text: "____ is used for pointer dereferencing in C++.", options: [], answer: "*" },
  { id: 78, category: "C++", qtype: "Fill in the blanks", text: "To include I/O stream header, use ____.", options: [], answer: "iostream" },
  { id: 79, category: "C++", qtype: "Fill in the blanks", text: "Polymorphism is achieved using ____ functions.", options: [], answer: "virtual" },
  { id: 80, category: "C++", qtype: "Fill in the blanks", text: "The base class for all C++ classes is ____.", options: [], answer: "Object" }
];

// Question Card
const QuestionCard = ({ question, selected, onSelect }) => (
  <Card sx={{ margin: 2 }}>
    <CardContent>
      <Typography variant="h6">{question.text}</Typography>
      {question.options.length > 0 ? (
        <RadioGroup value={selected} onChange={onSelect}>
          {question.options.map(opt => (
            <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
          ))}
        </RadioGroup>
      ) : (
        <input
          type="text"
          placeholder="Type your answer"
          value={selected || ""}
          onChange={e => onSelect({ target: { value: e.target.value } })}
          style={{
            padding: "8px 16px",
            width: "250px",
            fontSize: "16px",
            marginTop: "10px"
          }}
        />
      )}
    </CardContent>
  </Card>
);

const ResultPage = ({ answers, quizQuestions, score }) => (
  <Box sx={{ mt: 3, textAlign: "center" }}>
    <Typography variant="h5" color="primary">Your Score: {score} / {quizQuestions.length}</Typography>
    <Box sx={{ mt: 2 }}>
      {quizQuestions.map((q, idx) => (
        <Card key={q.id} sx={{
          mb: 2,
          background: answers[idx] === q.answer ||
            (q.options.length === 0 &&
              answers[idx]?.trim().toLowerCase() === q.answer.toLowerCase()) ? "#e0ffe0" : "#ffe0e0"
        }}>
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

const Questions = ({ user, quizSetup, onQuizFinished }) => {
  const quizQuestions = allQuestions
    .filter(q => q.category === quizSetup.category && q.qtype === quizSetup.qtype)
    .slice(0, 10);

  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (qIdx) => (e) => {
    setAnswers({ ...answers, [qIdx]: e.target.value });
  };

  // Score calculation function
  const computeScore = () => {
    let _score = 0;
    quizQuestions.forEach((q, idx) => {
      if (
        (q.options.length > 0 && answers[idx] === q.answer) ||
        (q.options.length === 0 && answers[idx]?.trim().toLowerCase() === q.answer.toLowerCase())
      ) {
        _score += 1;
      }
    });
    return _score;
  };

  // THIS is the auto score POST logic you missed
  const handleSubmit = async () => {
    const finalScore = computeScore();
    setScore(finalScore);
    setSubmitted(true);

    // Automatic POST to backend
    await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: user.username || user.name, // adjust per your login
        score: finalScore
      }),
    });

    // If you want parent App to switch to Scoreboard, use callback (optional):
    if (onQuizFinished) onQuizFinished();
  };

  if (quizQuestions.length === 0) {
    return (
      <Box sx={{ maxWidth: 600, margin: "auto", pt: 4, textAlign: "center" }}>
        <Typography variant="h5" color="error">
          No questions available for {quizSetup.category} - {quizSetup.qtype}
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 600, margin: "auto", pt: 4 }}>
      <Typography variant="h4" align="center" color="secondary" gutterBottom>
        {quizSetup.category} Quiz ({quizSetup.qtype} Questions)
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
        <ResultPage answers={answers} quizQuestions={quizQuestions} score={score} />
      )}
    </Box>
  );
};

export default Questions;