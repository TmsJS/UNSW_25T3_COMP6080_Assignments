// 1. Import components
import Header from "./header.jsx";

// 2. Import pages
import Dashboard from "./pages/Dashboard.jsx";
//import GuessNum from "./pages/GuessNum.jsx";
//import TicTacToe from "./pages/TicTacToe.jsx";
//import SealBox from "./pages/Sealbox.jsx";

export default function App() {
  const path = window.location.pathname;

  // 用来保存要渲染哪一个页面组件
  let PageComponent = null;

  // 根据 URL 地址判断应该显示哪个页面
  // http://localhost:5173/blanko → import Blanko from "./pages/Blanko.jsx";
  if (path === "/") PageComponent = <Dashboard />;         // 主页 Dashboard
  else if (path === "/guessnum") PageComponent = <GuessNum />; // Game 1 
  else if (path === "/tictactoe") PageComponent = <TicTacToe />;   // Game 2 
  else if (path === "/sealbox") PageComponent = <SealBox />;   // Game 3 
  else PageComponent = <Dashboard />;  // fallback：如果路径不存在 → 回到主页

  return (
    <div className="app">
      {/* Header 在所有页面都显示（考试要求） */}
      <Header />

      {/* main-body 负责显示不同页面（Dashboard 或游戏页面） */}
      <main className="main-body">
        {PageComponent}
      </main>

    </div>
  );
}
