import React from "react";

function ExibirNome({ nome }) {
  return <p>Olá, {nome || "Visitante"}!</p>;
}
export default ExibirNome;
