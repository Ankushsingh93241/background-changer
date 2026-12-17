
import React, { useState } from "react";
import "./Bgchanger.css";

function Bgchanger() {
  const colors = ["Red", "Orange", "Blue", "Green", "Purple"];
  const [bgcolor, setBgcolor] = useState("white");

  return (
    <div
      className="bg-container"
      style={{ backgroundColor: bgcolor }}
    >
      <div className="color-card">
        <h1>🎨 Pick Your Color!</h1>
        <p>Choose your favorite color below</p>

        <div className="button-container">
          {colors.map((color) => (
            <button
              key={color}
              className="color-btn"
              style={{ backgroundColor: color }}
              onClick={() => setBgcolor(color.toUpperCase())}
            >
              {color}
            </button>
          ))}
        </div>

        <h3>Selected Color: {bgcolor}</h3>

        <button
          className="reset-btn"
          onClick={() => setBgcolor("White")}
        >
          Reset Color
        </button>
      </div>
    </div>
  );
}

export default Bgchanger;
