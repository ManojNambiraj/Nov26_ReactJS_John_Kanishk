import { useState } from "react";
import "./App.css";

function LikeBtns() {
  const [state, setState] = useState(0);
  const [color, setColor] = useState("white");

  const handleLike = () => {
    setState(state + 1);
    setColor("green");
  };

  const handleDislike = () => {
    setState(state - 1);
    setColor("red");
  };

  return (
    <div className="App">
      <h2 style={{ backgroundColor: color }}>{state}</h2>

      <button onClick={handleLike}>Like 👍</button>
      <button onClick={handleDislike}>Dislike 👎</button>
    </div>
  );
}

export default LikeBtns;

// Hooks -> useState
