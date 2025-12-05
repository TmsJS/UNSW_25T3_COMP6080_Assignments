import "./Header.css";

export default function Header() {
  return (
    <header className="header">
      {/*put your picture in public folder
      logo Is in the top left corner of the header bar. (0.5)*/}
      <img src="/logo.png" className="logo" alt="logo" />

      <nav className="nav">
        <a href="/">Dashboard</a>
        <a href="/guessnum">Guess The Number</a>
        {/*change url -> http://localhost:5173/blanko*/}
        <a href="/tictactoe">Tic Tac Toe</a>
        <a href="/sealbox">Seal The Box</a>
      </nav>

      <nav className="nav-small">
        <a href="/">Dash</a>
        <a href="/guessnum">Guess</a>
        <a href="/tictactoe">Tic</a>
        <a href="/sealbox">Seal</a>
      </nav>
    </header>
  );
}
