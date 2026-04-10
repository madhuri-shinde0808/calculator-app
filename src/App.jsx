import { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "C", "1", "2",
    "+", "3", "4",
    "-", "5", "6",
    "*", "7", "8",
    "/", "=", "9",
    "0", "."
  ];

  return (
    <div className="container">
      <input type="text" value={input} readOnly className="display" />

      <div className="grid">
        {buttons.map((btn, index) => (
          <button key={index} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;