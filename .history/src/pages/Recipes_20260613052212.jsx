import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import toast from "react-hot-toast";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function fetchRecipes() {
    try {
      const res = await apiClient.get("/recipes");
      setRecipes(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Error loading recipes");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchRecipes();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Delete this recipe?")) return;

    try {
      await apiClient.delete(`/recipes/${id}`);
      setRecipes((prev) => prev.filter((r) => r._id !== id));
      toast.success("Recipe deleted");
    } catch (err) {
      console.error(err);
      toast.error("Error deleting recipe");
    }
  }

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <Navbar />
        <Skeleton height={40} width={200} />
        <div style={{ marginTop: "20px" }}>
          <Skeleton height={220} count={3} style={{ marginBottom: "20px" }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", background: "#FFF7F2", minHeight: "100vh" }}>
      <Navbar />
      <h1 style={{ color: "#C97C5D", marginBottom: "20px" }}>Recipes</h1>

      {recipes.length === 0 && <p>No recipes yet. Add one!</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {recipes.map((recipe) => (
          <div
            key={recipe._id}
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "16px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
              border: "1px solid #F3D2C1",
            }}
          >
            {recipe.image && (
              <img
                src={`http://localhost:5000${recipe.image}`}
                alt={recipe.name}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  marginBottom: "12px",
                }}
              />
            )}

            <h2 style={{ color: "#C97C5D", marginBottom: "8px" }}>
              {recipe.name}
            </h2>

            {recipe.ingredients && (
              <p style={{ fontSize: "14px", color: "#555" }}>
                <strong>Ingredients:</strong>{" "}
                {Array.isArray(recipe.ingredients)
                  ? recipe.ingredients.join(", ")
                  : recipe.ingredients}
              </p>
            )}

            <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>
              <button
                onClick={() => navigate(`/edit-recipe/${recipe._id}`)}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg, #F4A261, #E76F51)",
                  color: "white",
                  border: "none",
                  borderRadius: "999px",
                  padding: "8px 12px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(recipe._id)}
                style={{
                  flex: 1,
                  background: "#FF4B4B",
                  color: "white",
                  border: "none",
                  borderRadius: "999px",
                  padding: "8px 12px",
                  cursor: "pointer",
                  fontSize: "14px",
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
