import { useState, useEffect } from "react";
import "./Slido.css";     // 你需要自己创建一个 CSS 文件来控制格子布局

export default function Slido() {
  // 3x3 grid，里面放 8 张图 + "blank"
  const [grid, setGrid] = useState([]);
  const [blankPos, setBlankPos] = useState({ row: 0, col: 0 });
  const [hasMoved, setHasMoved] = useState(false); // Reset 按钮是否禁用
  const [isSolved, setIsSolved] = useState(false); // Solve 按钮是否禁用

  const images = [
    "shrek1.png",
    "shrek2.png",
    "shrek3.png",
    "shrek4.png",
    "shrek5.png",
    "shrek6.png",
    "shrek7.png",
    "shrek8.png",
  ];

  const solvedGrid = [
    ["shrek1.png", "shrek2.png", "shrek3.png"],
    ["shrek4.png", "shrek5.png", "shrek6.png"],
    ["shrek7.png", "shrek8.png", "blank"],
  ];

  // -------------------------
  // 初始化游戏
  // -------------------------
  useEffect(() => {
    startGame();
  }, []);

  function startGame() {
    // 打乱图片 + blank
    const allTiles = [...images, "blank"];

    // 洗牌算法
    for (let i = allTiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allTiles[i], allTiles[j]] = [allTiles[j], allTiles[i]];
    }

    // 转成 3x3 grid
    const newGrid = [];
    for (let i = 0; i < 3; i++) {
      newGrid.push(allTiles.slice(i * 3, i * 3 + 3));
    }

    // 找空格位置
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (newGrid[r][c] === "blank") {
          setBlankPos({ row: r, col: c });
        }
      }
    }

    setGrid(newGrid);
    setHasMoved(false);  // Reset 在没有移动前禁用
    setIsSolved(false);  // Solve 在未胜利时可用
  }

  // -------------------------
  // 判断是否相邻
  // -------------------------
  function isAdjacent(r, c) {
    const br = blankPos.row;
    const bc = blankPos.col;

    return (
      (r === br && Math.abs(c - bc) === 1) ||
      (c === bc && Math.abs(r - br) === 1)
    );
  }

  // -------------------------
  // 交换格子
  // -------------------------
  function moveTile(r, c) {
    if (!isAdjacent(r, c)) return;

    const newGrid = structuredClone(grid);
    newGrid[blankPos.row][blankPos.col] = newGrid[r][c];
    newGrid[r][c] = "blank";

    setGrid(newGrid);
    setBlankPos({ row: r, col: c });

    setHasMoved(true);

    checkSolved(newGrid);
  }

  // -------------------------
  // 键盘移动
  // -------------------------
  function handleKey(e) {
    if (isSolved) return;

    const { row, col } = blankPos;

    if (e.key === "ArrowUp" && row < 2) moveTile(row + 1, col);
    if (e.key === "ArrowDown" && row > 0) moveTile(row - 1, col);
    if (e.key === "ArrowLeft" && col < 2) moveTile(row, col + 1);
    if (e.key === "ArrowRight" && col > 0) moveTile(row, col - 1);
  }

  // -------------------------
  // 判断是否胜利
  // -------------------------
  function checkSolved(g) {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (g[r][c] !== solvedGrid[r][c]) return;
      }
    }

    // 胜利！！
    alert("Correct!");
    addWinToDashboard();
    setIsSolved(true);

    // 自动进入完成状态（不能移动了）
  }

  function addWinToDashboard() {
    const saved = Number(localStorage.getItem("gamesWon") || 0);
    localStorage.setItem("gamesWon", saved + 1);
  }

  // -------------------------
  // Solve 按钮 → 直接完成
  // -------------------------
  function solve() {
    setGrid(solvedGrid);
    setBlankPos({ row: 2, col: 2 });
    setIsSolved(true);
  }

  // -------------------------
  // 渲染格子
  // -------------------------
  return (
    <div className="slido-container" tabIndex={0} onKeyDown={handleKey}>
      <div className="grid">
        {grid.map((row, r) =>
          row.map((tile, c) => (
            <div
              key={`${r}-${c}`}
              className="cell"
              onClick={() => moveTile(r, c)}
            >
              {tile !== "blank" && (
                <img
                  src={`/assets/${tile}`}
                  alt=""
                  className="tile-img"
                />
              )}
            </div>
          ))
        )}
      </div>

      <div className="buttons">
        <button onClick={solve} disabled={isSolved}>
          Solve
        </button>

        <button onClick={startGame} disabled={!hasMoved}>
          Reset
        </button>
      </div>
    </div>
  );
}
