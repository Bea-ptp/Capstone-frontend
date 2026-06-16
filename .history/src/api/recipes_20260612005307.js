import apiClient from "./client";

export async function getRecipes() {
  const res = await apiClient.get("/recipes");
  return res.data;
}