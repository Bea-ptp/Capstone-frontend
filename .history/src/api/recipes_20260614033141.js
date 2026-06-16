import apiClient from "./client";

export async function getRecipes() {
   apiClient.get("/recipes");
  return res.data;
}