import { useEffect, useState } from "react";
import { getNotes, addNote, deleteNote } from "../api/notes";

export default function useNotes(recipeId) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!recipeId) return; 
    getNotesByRecipe(recipeId).then(setNotes);
  }, [recipeId]);

  const addNewNote = async (text) => {
   const newNote = await  addNote(recipeId, text);
    setNotes((prev) => [...prev, newNote]);
  };
    
  const removeNote = async (noteId) => {
    await deleteNote(noteId);
    setNotes((prev) => prev.filter((n) => n._id !== noteId));
  };

  return { notes, addNewNote, removeNote };


}


 