import React from "react";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import useFavorites from "../hooks/useFavorites";

export default function ViewRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { favorites, toggleFavorite } = useFavorites();

  useEffect(() => {
    async function loadRecipe() {
      try {
        const res = await apiClient.get(`/recipes/${id}`);
        setRecipe(res.data);
      } catch (err) {
        console.error("Failed to load recipe");
      } finally {
        setLoading(false);
      }
    }
    loadRecipe();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!recipe) return <p>Recipe not found.</p>;

  const isFavorite = favorites.includes(recipe._id);

  return (
    <>
      <Navbar />

      <div className="view-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <h1>{recipe.name}</h1>

        {recipe.image && (
          <img src={recipe.image} alt={recipe.name} className="view-image" />
        )}

        {recipe.category && (
          <span className={`badge badge-${recipe.category.toLowerCase()}`}>
            {recipe.category}
          </span>
        )}

        <button
          className="favorite-btn"
          onClick={() => toggleFavorite(recipe._id)}
        >
          <span className={`heart ${isFavorite ? "filled" : ""}`}>
            {isFavorite ? "♥" : "♡"}
          </span>
        </button>

        <h2>Ingredients</h2>
        <p>{recipe.ingredients}</p>

        <h2>Instructions</h2>
        <p>{recipe.instructions}</p>

        <button
          className="edit-btn"
          onClick={() => navigate(`/edit-recipe/${recipe._id}`)}
        >
          Edit Recipe
        </button>
      </div>
    </>
  );
}