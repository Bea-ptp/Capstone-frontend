import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { deleteRecipe } from "../api/recipes";
import toast from "react-hot-toast";
import useFavorites from "../hooks/useFavorites";
import "./Recipes.css";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    async function loadRecipes() {
      try {
        const res = await apiClient.get("/recipes");
        setRecipes(res.data);
      } catch (err) {
        setError("Failed to load recipes");
      } finally {
        setLoading(false);
      }
    }

    loadRecipes();
  }, []);

  const filteredRecipes = showOnlyFavorites
    ? recipes.filter((r) => favorites.includes(r._id))
    : recipes;

  return (
    <div className="recipes-page">
      <div className="recipes-content">

        <Navbar />

        <div className="page-container">
          <h1 style={{ color: "#fff", textShadow: "1px 1px 2px rgba(0,0,0,0.6)" }}>
          Recipes
          </h1>
          <h1>Recipes</h1>

          {/* FAVORITES TOGGLE */}
          <button
            className="favorite-toggle-btn"
            onClick={() => setShowOnlyFavorites(!showOnlyFavorites)}
          >
            {showOnlyFavorites ? "Show All Recipes" : "Show Only Favorites"}
          </button>

          {loading && <p>Loading recipes...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && filteredRecipes.length === 0 && (
            <p>No recipes found.</p>
          )}

          <div className="recipe-list">
            {filteredRecipes.map((recipe) => (
              <div key={recipe._id} className="recipe-card">

                {/* IMAGE */}
                {recipe.image && (
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="recipe-image"
                  />
                )}

                {/* NAME */}
                <h2>{recipe.name}</h2>

                {/* CATEGORY BADGE */}
                {recipe.category && (
                  <span className={`badge badge-${recipe.category.toLowerCase()}`}>
                    {recipe.category}
                  </span>
                )}

                {/* HEART BUTTON */}
                <button
                  className="favorite-btn"
                  onClick={() => toggleFavorite(recipe._id)}
                >
                  <span className={`heart ${favorites.includes(recipe._id) ? "filled" : ""}`}>
                    {favorites.includes(recipe._id) ? "♥" : "♡"}
                  </span>
                </button>

                {/* DETAILS */}
                <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
                <p><strong>Instructions:</strong> {recipe.instructions}</p>

                {/* EDIT BUTTON */}
                <button onClick={() => navigate(`/edit-recipe/${recipe._id}`)}>
                  Edit
                </button>

                {/* DELETE BUTTON */}
                <button
                  onClick={async () => {
                    if (!confirm("Delete this recipe?")) return;

                    await deleteRecipe(recipe._id);
                    setRecipes(recipes.filter((r) => r._id !== recipe._id));
                    toast.success("Recipe deleted!");
                  }}
                  style={{ background: "red", color: "white" }}
                >
                  Delete
                </button>

              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}