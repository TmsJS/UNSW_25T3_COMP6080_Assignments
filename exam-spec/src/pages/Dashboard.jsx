import { useState, useEffect } from "react";
import "./Dashboard.css";


export default function Dashboard() {
  const [score, setScore] = useState(null);       // X
  const [initialScore, setInitialScore] = useState(null); // URL 初始值

  // 加载初始分数（第一次进入页面或 localStorage 为空）
  useEffect(() => {
    const saved = localStorage.getItem("needWins");

    if (saved !== null) {
      setScore(Number(saved));
      return;
    }

    // 从 URL 获取初始值
    fetch("https://cgi.cse.unsw.edu.au/~cs6080/raw/data/score.json")
      .then(res => res.json())
      .then(data => {
        setScore(data.score);
        setInitialScore(data.score);
        localStorage.setItem("needWins", data.score);
      });
  }, []);

  // 当 score 变为 0 时触发
  useEffect(() => {
    if (score === 0) {
      alert("Congratulations!");

      // 重置为初始值
      if (initialScore !== null) {
        setScore(initialScore);
        localStorage.setItem("needWins", initialScore);
      }
    }
  }, [score, initialScore]);

  // Reset 按钮逻辑
  const resetScore = () => {
    if (initialScore !== null) {
      setScore(initialScore);
      localStorage.setItem("needWins", initialScore);
    }
  };

  // loading 时不渲染
  if (score === null) return <div style={{ color: "white" }}>Loading...</div>;

  return (
    <div className="dashboard-container">

      <p className="line1">Choose your option from the navbar.</p>

      <p className="line2">Games you need to win: {score}</p>

      <button className="reset-btn" onClick={resetScore}>
        Reset
      </button>

    </div>
  );
}

