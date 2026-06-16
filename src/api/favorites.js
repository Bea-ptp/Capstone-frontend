import apiClient from "./apiClient.js";

export async function getFavorites() {
  const response = await apiClient.get("/favorites");
  return response.data;
}

export async function addFavorite(recipeId) {
  const response = await apiClient.post("/favorites", { recipeId });
  return response.data;
}

export async function removeFavorite(recipeId) {
  const response = await apiClient.delete(`/favorites/${recipeId}`);
  return response.data;
}