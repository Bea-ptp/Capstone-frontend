import { useEffect, useState } from "react";
import { getRecipes } from "../api/recipes.js";

export function useRecipes() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function load() {
      const data = await getRecipes();
      console.log("BACKEND RECIPES:", data);
      setRecipes(data);
    }
    load();
  }, []);

  // SEARCH
  const searched = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  // FILTER
  const filteredRecipes =
    filter === "all"
      ? searched
      : searched.filter((recipe) => recipe.difficulty === filter);

  return {
    filteredRecipes,
    setSearch,
    setFilter,
  };
}