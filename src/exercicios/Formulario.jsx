import React, { useState } from "react";

function Formulario() {
  const [texto, setTexto] = useState("");

  // Não precisamos tipar o evento 'e'
  const handleChange = (e) => {
    setTexto(e.target.value);
  };

  const handleClick = () => {
    console.log("Valor digitado:", texto);
    alert("Olhe o console!");
  };

  return (
    <div>
      <h3>Formulário Controlado</h3>
      <input
        type="text"
        value={texto}
        onChange={handleChange}
        placeholder="Digite algo..."
      />
      <button onClick={handleClick}>Log</button>
    </div>
  );
}

export default Formulario;
