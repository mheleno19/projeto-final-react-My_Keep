import React from "react";

function NoteItem({ note, onDelete }) {
  return (
    <div className="note-card">
      <div className="note-content">
        {note.title && <h3>{note.title}</h3>}
        <p>{note.content}</p>
      </div>

      <div className="note-footer">
        {/* Botão para deletar a nota */}
        <button
          onClick={() => onDelete(note.id)}
          className="delete-btn"
          title="Excluir nota"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default NoteItem;
