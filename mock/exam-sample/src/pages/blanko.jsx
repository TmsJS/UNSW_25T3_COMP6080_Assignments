import { useState, useEffect } from "react";
import "./Blanko.css";

export const strs = [
  "the fat cats",
  "larger frogs",
  "banana cakes",
  "unsw vs usyd",
  "french toast",
  "hawaii pizza",
  "barack obama",
];

export default function Blanko() {
  const [chars, setChars] = useState([]);      // 12 个字符（数组）
  const [inputs, setInputs] = useState({});    // 3 个输入框的答案
  const [answer, setAnswer] = useState({});    // 正确答案

  useEffect(() => {
    startNewGame();
  }, []);

  function startNewGame() {
    // 随机挑选一句字符串
    const str = strs[Math.floor(Math.random() * strs.length)];
    const arr = str.split(""); // 转成字符数组（长度 12）

    // 找到所有非空格位置
    const nonSpaceIndexes = arr
      .map((ch, i) => (ch !== " " ? i : -1))
      .filter((i) => i !== -1);

    // 随机挑选 3 个非空格位置
    const chosen = [];
    while (chosen.length < 3) {
      const idx =
        nonSpaceIndexes[
          Math.floor(Math.random() * nonSpaceIndexes.length)
        ];
      if (!chosen.includes(idx)) chosen.push(idx);
    }

    // 正确答案存下来
    const answerMap = {};
    chosen.forEach((i) => {
      answerMap[i] = arr[i];
      arr[i] = ""; // 用空字符占位，但渲染成 input
    });

    setAnswer(answerMap);
    setInputs({});
    setChars(arr);
  }

  function handleChange(i, value) {
    if (value.length > 1) return; // 只允许单字符
    const newInputs = { ...inputs, [i]: value };
    setInputs(newInputs);

    // 判断 3 个都填完了吗？
    if (Object.keys(answer).length === Object.keys(newInputs).length) {
      checkCorrect(newInputs);
    }
  }

  function checkCorrect(userInputs) {
    for (const pos in answer) {
      if (userInputs[pos] !== answer[pos]) return; // 有一个不对，直接退出
    }

    alert("Correct!");

    // 更新 Dashboard 的 gamesWon
    const saved = localStorage.getItem("gamesWon");
    const newScore = saved ? Number(saved) + 1 : 1;
    localStorage.setItem("gamesWon", newScore);

    startNewGame();
  }

  return (
    <div className="blanko-container">
      <div className="boxes">
        {chars.map((ch, i) => (
          <div key={i} className="box">
            {ch === "" ? (
              <input
                maxLength={1}
                value={inputs[i] || ""}
                onChange={(e) => handleChange(i, e.target.value)}
              />
            ) : (
              ch
            )}
          </div>
        ))}
      </div>

      <button className="reset-btn" onClick={startNewGame}>
        Reset
      </button>
    </div>
  );
}
