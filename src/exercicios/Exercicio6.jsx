import React, { useState } from "react";
import InputNome from "./InputNome";
import ExibirNome from "./ExibirNome";

function Exercicio6() {
  const [nome, setNome] = useState("");

  return (
    <div>
      <h3>Lifting State Up</h3>
      <InputNome aoDigitar={setNome} />
      <ExibirNome nome={nome} />
    </div>
  );
}
export default Exercicio6;
