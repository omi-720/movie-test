import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const min = 0;
  const max = 20;

  function increment() {
    setCount(prev => Math.min(prev + 1, max));
  }

  function decrement() {
    setCount(prev => Math.max(prev - 1, min));
  }

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      maxWidth: 250,
      margin: "20px auto",
      padding: 20,
      border: "2px solid #444",
      borderRadius: 8,
      textAlign: "center"
    }}>
      <h2>Snacks Counter</h2>
      <div style={{ fontSize: 48, margin: "20px 0" }}>{count}</div>
      <div>
        <button
          onClick={decrement}
          disabled={count === min}
          style={{
            padding: "8px 16px",
            fontSize: 24,
            marginRight: 10,
            cursor: count === min ? "not-allowed" : "pointer",
          }}
        >
          -
        </button>
        <button
          onClick={increment}
          disabled={count === max}
          style={{
            padding: "8px 16px",
            fontSize: 24,
            cursor: count === max ? "not-allowed" : "pointer",
          }}
        >
          +
        </button>
      </div>
      {count > 15 && (
        <p style={{ color: "red", fontWeight: "bold", marginTop: 15 }}>
          Snack Overload!
        </p>
      )}
    </div>
  );
}
