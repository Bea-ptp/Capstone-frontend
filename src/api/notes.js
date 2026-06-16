import apiClient from "./apiClient.js";

export async function getNotes(recipeId) {
  const response = await apiClient.get(`/notes/${recipeId}`);
  return response.data;
}

export async function addNote(recipeId, text) {
  const response = await apiClient.post(`/notes/${recipeId}`, { text });
  return response.data;
}

export async function updateNote(noteId, text) {
  const response = await apiClient.put(`/notes/${noteId}`, { text });
  return response.data;
}

export async function deleteNote(noteId) {
  const response = await apiClient.delete(`/notes/${noteId}`);
  return response.data;
}

export async function getAllNotes() {
  const response = await apiClient.get("/notes");
  return response.data;
}