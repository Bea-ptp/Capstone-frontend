import { useEffect, useState } from "react";
import { getAllNotes } from "../api/notes";

export default function useAllNotes() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    getAllNotes().then(setNotes);

  }, []);
  

  return notes;
}