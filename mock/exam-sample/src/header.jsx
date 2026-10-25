import "./Header.css";
// Contains a section for navigation that:

// For viewport widths over 800px, has text 
// Home | Blanko | Slido | Tetro. (0.5)

// For viewport widths less than or equal to 800px, 
// has text H | B | S | T. (0.5)

// Has the text aligned on the right hand side of the header bar. (0.5)

// Has the Home or H text linking to the page /; 
// has the Blanko or B text linking to the page /blanko; 
// has the Slido or S text linking to the page /slido; 
// and has the Tetro or T text linking to the page /tetro. (1.5)

export default function Header() {
  return (
    <header className="header">
      {/*put your picture in public folder
      logo Is in the top left corner of the header bar. (0.5)*/}
      <img src="/logo.png" className="logo" alt="logo" />

      <nav className="nav">
        <a href="/">Home</a>
        <a href="/blanko">Blanko</a>
        {/*change url -> http://localhost:5173/blanko*/}
        <a href="/slido">Slido</a>
        <a href="/tetro">Tetro</a>
      </nav>

      <nav className="nav-small">
        <a href="/">H</a>
        <a href="/blanko">B</a>
        <a href="/slido">S</a>
        <a href="/tetro">T</a>
      </nav>
    </header>
  );
}
