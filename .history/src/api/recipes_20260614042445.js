import apiClient from "./apiclient";

export async function getRecipes() {
  return apiClient.get("/recipes");
 ;
}
export function getRecipe(id) {
  return apiClient.get(`/recipes/${id}`);
}

export function createRecipe(data) {
  return apiClient.post("/recipes", data);
}

export function updateRecipe(id, data) {
  return apiClient.put(`/recipes/${id}`, data);
}

export function deleteRecipe(id) {
  return apiClient.delete(`/recipes/${id}`);
}