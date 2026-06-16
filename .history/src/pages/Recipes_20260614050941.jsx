import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import {deleteRecipe} from "../api/recipes" 

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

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

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Recipes</h1>

        {loading && <p>Loading recipes...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && recipes.length === 0 && (
          <p>No recipes yet. Add one!</p>
        )}

        <div className="recipe-list">
          {recipes.map((recipe) => (
            <div key={recipe._id} className="recipe-card">
              <h2>{recipe.name}</h2>
              <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
              <p><strong>Instructions:</strong> {recipe.instructions}</p>

              <button onClick={() => navigate(`/edit-recipe/${recipe._id}`)}>
                Edit
              </button>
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
    </>
  );
}

      