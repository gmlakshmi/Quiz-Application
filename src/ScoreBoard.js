import React, { useState, useEffect } from "react";
import "./ScoreBoard.css"; // make sure you create this CSS for styles

function ScoreBoard() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    fetch("/api/scores")
      .then((res) => res.json())
      .then((data) => {
        // Sort the scores descending, assign RANK (1st, 2nd, etc)
        const sorted = data
          .sort((a, b) => b.score - a.score)
          .map((score, idx) => ({
            ...score,
            rank: idx + 1,
          }));
        setScores(sorted);
      });
  }, []);

  // Helper for rank display
  const getRankLabel = (rank) => {
    if (rank === 1) return "🥇 1st";
    if (rank === 2) return "🥈 2nd";
    if (rank === 3) return "🥉 3rd";
    return `${rank}th`;
  };

  return (
    <div className="scoreboard-container">
      <h2 className="sb-title">🏆 ScoreBoard 🏆</h2>
      <table className="sb-table">
        <thead>
          <tr>
            <th>Rank</th>
            <th>User</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {scores.map((score) => (
            <tr key={score.id} className={score.rank === 1 ? "highlight" : ""}>
              <td>{getRankLabel(score.rank)}</td>
              <td>{score.username}</td>
              <td>{score.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ScoreBoard;
