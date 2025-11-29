import React, { useState } from "react";

function Contador() {
  const [numero, setNumero] = useState(0);

  return (
    <div>
      <h3>Contador: {numero}</h3>
      <button onClick={() => setNumero(numero + 1)}>+1</button>
      <button
        onClick={() => setNumero(numero - 1)}
        style={{ marginLeft: "10px" }}
      >
        -1
      </button>
    </div>
  );
}

export default Contador;
