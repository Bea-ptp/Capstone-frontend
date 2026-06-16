import { useState } from "react";

export default function NotesBox({ notes, onAdd, onDelete }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text);
    setText("");
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-4">
      <h2 className="text-xl font-semibold">Notes</h2>

      <ul className="space-y-2">
        {notes.map((note) => (
          <li key={note._id} className="flex justify-between items-center">
            <span>{note.text}</span>

            <button
              onClick={() => onDelete(note._id)}
              className="text-red-500 hover:text-red-700 font-bold"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a note..."
        className="w-full p-2 border rounded"
      />

      <button
        onClick={handleAdd}
        className="bg-[var(--primary)] text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Add Note
      </button>
    </div>
  );
}