import React, { useState } from "react";

function ListaTarefas() {
  const [tarefa, setTarefa] = useState("");
  const [lista, setLista] = useState([]);

  const adicionarTarefa = () => {
    if (tarefa.trim()) {
      setLista([...lista, tarefa]);
      setTarefa("");
    }
  };

  return (
    <div>
      <h3>Minhas Tarefas</h3>
      <input value={tarefa} onChange={(e) => setTarefa(e.target.value)} />
      <button onClick={adicionarTarefa}>Adicionar</button>

      <ul>
        {lista.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTarefas;
