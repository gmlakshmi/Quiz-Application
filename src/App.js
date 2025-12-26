import React, { useState } from "react";
import Signup from "./Signup";
import Login from "./Login";
import SelectQuiz from "./SelectQuiz";
import Questions from "./Questions";
import ScoreBoard from "./ScoreBoard";
import "./App.css";

function App() {
  const [tab, setTab] = useState("login");
  const [user, setUser] = useState(null);
  const [quizSetup, setQuizSetup] = useState(null);

  const handleUserLogin = (userData) => {
    setUser(userData);
    setTab("select");
  };

  const handleLogout = () => {
    setUser(null);
    setTab("login");
    setQuizSetup(null);
  };

  return (
    <div className="app-container">
      <h1>Quiz App</h1>
      <div className="tabs">
        {/* Tabs for not logged-in users */}
        {!user && (
          <>
            <button className={tab === "login" ? "tab-btn active" : "tab-btn"} onClick={() => setTab("login")}>
              Login
            </button>
            <button className={tab === "signup" ? "tab-btn active" : "tab-btn"} onClick={() => setTab("signup")}>
              Signup
            </button>
          </>
        )}
        {/* Tabs for logged-in user */}
        {user && (
          <>
            <button className={tab === "select" ? "tab-btn active" : "tab-btn"} onClick={() => setTab("select")}>
              Select Quiz
            </button>
            <button
              className={tab === "questions" ? "tab-btn active" : "tab-btn"}
              onClick={() => setTab("questions")}
              disabled={!quizSetup}
            >
              Questions
            </button>
            <button
              className={tab === "scoreboard" ? "tab-btn active" : "tab-btn"}
              onClick={() => setTab("scoreboard")}
            >
              ScoreBoard
            </button>
            <button className="tab-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>

      {/* View controls */}
      {!user && tab === "login" && <Login onLogin={handleUserLogin} />}
      {!user && tab === "signup" && <Signup onSignup={handleUserLogin} />}
      {user && tab === "select" && (
        <SelectQuiz
          onStart={(setupData) => {
            setQuizSetup(setupData);
            setTab("questions");
          }}
        />
      )}
      {user && tab === "questions" && quizSetup && (
        <Questions
          user={user}
          quizSetup={quizSetup}
          onQuizFinished={() => setTab("scoreboard")}
        />
      )}
      {user && tab === "scoreboard" && <ScoreBoard />}
    </div>
  );
}

export default App;
