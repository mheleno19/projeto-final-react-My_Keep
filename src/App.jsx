import { useState, useEffect } from "react";
import "./App.css"; // Vamos criar esse CSS abaixo

// Importando os componentes do Projeto Final
import Header from "./projeto-final/Header";
import NoteForm from "./projeto-final/NoteForm";
import NoteItem from "./projeto-final/NoteItem";

function App() {
  // Estado principal: Array de notas
  const [notes, setNotes] = useState([]);

  // useEffect: Atualiza o título da página quando o número de notas muda
  useEffect(() => {
    document.title = `My Keep (${notes.length})`;
  }, [notes]);

  // Função para adicionar nota (recebe do NoteForm)
  const addNote = (newNote) => {
    setNotes((prevNotes) => [
      ...prevNotes,
      { ...newNote, id: Date.now() }, // Adiciona um ID único baseado no tempo
    ]);
  };

  // Função para deletar nota (passada para NoteItem)
  const deleteNote = (id) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  return (
    <div className="App">
      <Header contagem={notes.length} />

      <NoteForm onAddNote={addNote} />

      <div className="notes-grid">
        {notes.length > 0 ? (
          notes.map((note) => (
            <NoteItem key={note.id} note={note} onDelete={deleteNote} />
          ))
        ) : (
          <p className="empty-msg">Nenhuma nota criada ainda... 📝</p>
        )}
      </div>
    </div>
  );
}

export default App;
