import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";

export default function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();

  const query = new URLSearchParams(location.search).get("q") || "";
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    async function loadRecipes() {
      const res = await apiClient.get("/recipes");
      setRecipes(res.data);
    }
    loadRecipes();
  }, []);

  const filtered = recipes.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase()) ||
    r.category?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Search Results for: "{query}"</h1>

        {filtered.length === 0 && <p>No recipes found.</p>}

        <div className="recipe-list">
          {filtered.map((recipe) => (
            <div key={recipe._id} className="recipe-card">

              {/* ⭐ IMAGE */}
              {recipe.image && (
                <img
                  src={recipe.image}
                  alt={recipe.name}
                  className="recipe-image"
                />
              )}

              {/* ⭐ NAME */}
              <h2>{recipe.name}</h2>

              {/* ⭐ CATEGORY BADGE */}
              {recipe.category && (
                <span className={`badge badge-${recipe.category.toLowerCase()}`}>
                  {recipe.category}
                </span>
              )}

              <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
              <p><strong>Instructions:</strong> {recipe.instructions}</p>

              <button onClick={() => navigate(`/edit-recipe/${recipe._id}`)}>
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}