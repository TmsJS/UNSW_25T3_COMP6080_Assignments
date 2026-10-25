import { useState, useEffect } from "react";
import "./Dashboard.css";

export default function Dashboard() {
  const [gamesWon, setGamesWon] = useState(null);

  // Fetch initial value if empty
  useEffect(() => {
    const saved = localStorage.getItem("gamesWon");

    if (saved === null) {
      // first-time load → fetch initial value
      fetchInitialValue();
    } else {
      setGamesWon(Number(saved));
    }
  }, []);

  // fetch default score (5 marks feature)
  async function fetchInitialValue() {
    const res = await fetch(
      "https://cgi.cse.unsw.edu.au/~cs6080/raw/data/info.json"
    );
    const data = await res.json();

    setGamesWon(data.score);
    localStorage.setItem("gamesWon", data.score);
  }

  // reset button handler
  function handleReset() {
    fetchInitialValue();
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-box">
        {/*[The first line is the text :"Please choose an option from the navbar." ]*/}
        <p className="line1">
          Please choose an option from the navbar.</p>

        <p className="line2">
          Games won: {gamesWon}{" "}
          {/*When (reset) (a button) is clicked, the counter X will be reset. */}
          <button className="reset-btn" onClick={handleReset}>
            reset
          </button>
        </p>
      </div>
    </div>
  );
}
