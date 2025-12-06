import "./header.css";

export default function Navbar() {
  return (
    <nav className="navbar">

      {/* 5 equal boxes */}
      <div className="nav-box">
        <img src="/logo.png" className="logo" alt="logo" />
      </div>

      <a className="nav-box" href="/dashboard">
        <span className="full-text">Dashboard</span>
        <span className="short-text">Dash</span>
      </a>

      <a className="nav-box" href="/game/guessthenumber">
        <span className="full-text">Guess The Number</span>
        <span className="short-text">Guess</span>
      </a>

      <a className="nav-box" href="/game/tictactoe">
        <span className="full-text">Tic Tac Toe</span>
        <span className="short-text">Tic</span>
      </a>

      <a className="nav-box" href="/game/sealthebox">
        <span className="full-text">Seal The Box</span>
        <span className="short-text">Seal</span>
      </a>
    </nav>
  );
}
