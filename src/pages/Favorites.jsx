import Navbar from "../components/Navbar";
import useFavorites from "../hooks/useFavorites";
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import RecipeCard from "../components/RecipeCard";

export default function Favorites() {
  const { favorites } = useFavorites();
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    async function loadAll() {
      const res = await apiClient.get("/recipes");
      setRecipes(res.data);
    }
    loadAll();
  }, []);

  const favoriteRecipes = recipes.filter((r) =>
    favorites.includes(r._id)
  );

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Your Favorite Recipes</h1>

        {favoriteRecipes.length === 0 && <p>No favorites yet.</p>}

        <div className="recipe-list">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </div>
    </>
  );
}