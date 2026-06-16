import apiClient from "./client";

export async function getRecipes() {
  return  apiClient.get("/recipes");
  return res.data;
}