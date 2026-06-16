import { useEffect, useState } from "react";
import { getAllNotes } from "../api/notes";

function Notes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    async function loadNotes() {
      const data = await getAllNotes();
      setNotes(data);
    }
    loadNotes();
  }, []);

  return (
    <div>
      <h1>Notes</h1>
      {notes.map(note => (
        <div key={note.id}>{note.title}</div>
      ))}
    </div>
  );
}

export default Notes;