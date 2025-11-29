import React from "react";

function InputNome({ aoDigitar }) {
  return (
    <input
      type="text"
      placeholder="Seu nome"
      onChange={(e) => aoDigitar(e.target.value)}
    />
  );
}
export default InputNome;
