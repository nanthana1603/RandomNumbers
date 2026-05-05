import React, { useState } from "react";

function App() {
  const [number, setNumber] = useState(0);

  const generateRandom = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Random Number Generator</h1>

      <h2>{number}</h2>

      <button onClick={generateRandom}>
        Generate Number
      </button>
    </div>
  );
}

export default App;
