import React, { useState } from "react";

function NoteForm({ onAddNote }) {
  // Estado local para os inputs
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validação simples: só cria se tiver título ou conteúdo
    if (title.trim() || content.trim()) {
      // Envia o objeto para o pai (Lifting State Up)
      onAddNote({ title, content });

      // Limpa os campos
      setTitle("");
      setContent("");
    }
  };

  return (
    <div className="note-form-container">
      <form onSubmit={handleSubmit} className="note-form">
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="form-input title-input"
        />
        <textarea
          placeholder="Criar uma nota..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="3"
          className="form-input content-input"
        />
        <button type="submit" className="add-btn">
          +
        </button>
      </form>
    </div>
  );
}

export default NoteForm;
