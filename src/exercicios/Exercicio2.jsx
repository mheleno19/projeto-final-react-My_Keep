import React from "react";
import Mensagem from "./Mensagem";

function Exercicio2() {
  return (
    <div>
      <h2>Teste de Props</h2>
      <Mensagem texto="Esta é a primeira mensagem." />
      <Mensagem texto="React com JSX é bem dinâmico!" />
    </div>
  );
}

export default Exercicio2;
