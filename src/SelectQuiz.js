// SelectQuiz.jsx
import React, { useState } from "react";

const programmingCategories = ["C", "Java", "Python", "C++"];
const questionTypes = ["Objective", "Fill in the blanks"];

function SelectQuiz({ onStart }) {
  const [category, setCategory] = useState("");
  const [qtype, setQtype] = useState("");

  const handleStart = () => {
    if (category && qtype) {
      onStart({ category, qtype });
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      <h2>Select Quiz Category</h2>
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">Choose Language</option>
        {programmingCategories.map(cat => (
          <option key={cat}>{cat}</option>
        ))}
      </select>
      <h2 style={{ marginTop: 30 }}>Select Question Type</h2>
      <select value={qtype} onChange={e => setQtype(e.target.value)}>
        <option value="">Choose Type</option>
        {questionTypes.map(type => (
          <option key={type}>{type}</option>
        ))}
      </select>
      <br/><br/>
      <button
        style={{ padding: "10px 30px", background: "#1976d2", color: "#FFF", borderRadius: 7, fontWeight: "bold", fontSize: 16 }}
        disabled={!category || !qtype}
        onClick={handleStart}
      >
        Start Quiz
      </button>
    </div>
  );
}

export default SelectQuiz;
