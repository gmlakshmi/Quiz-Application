import React, { useState } from 'react';

const AddScore = () => {
  const [username, setUsername] = useState('');
  const [score, setScore] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/scores", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, score: parseInt(score) }),
    });
    setUsername('');
    setScore('');
    // Optionally refresh the ScoreBoard (call its fetch again)
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="User Name" required />
      <input value={score} type="number" onChange={e => setScore(e.target.value)} placeholder="Score" required />
      <button type="submit">Submit Score</button>
    </form>
  );
};

export default AddScore;
