import { useNavigate } from "react-router-dom";
import useFavorites from "../hooks/useFavorites";

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavorites();

  const isFavorite = favorites.includes(recipe._id);

  return (
    <div className="recipe-card">

      {/* IMAGE */}
      {recipe.image && (
        <img src={recipe.image} alt={recipe.name} className="recipe-image" />
      )}

      {/* NAME */}
      <h2>{recipe.name}</h2>

      {/* CATEGORY BADGE */}
      {recipe.category && (
        <span className={`badge badge-${recipe.category.toLowerCase()}`}>
          {recipe.category}
        </span>
      )}

      {/* ⭐ HEART BUTTON */}
      <button
        className="favorite-btn"
        onClick={() => toggleFavorite(recipe._id)}
      >
        <span className={`heart ${isFavorite ? "filled" : ""}`}>
          {isFavorite ? "♥" : "♡"}
        </span>
      </button>

      {/* EDIT BUTTON */}
      <button onClick={() => navigate(`/edit-recipe/${recipe._id}`)}>
        Edit
      </button>
    </div>
  );
    <button onClick={() => navigate(`/recipe/${recipe._id}`)}>
  View
</button>


}

