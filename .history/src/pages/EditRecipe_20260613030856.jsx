import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecipe() {
      try {
        const res = await apiClient.get(`/recipes/${id}`);
        const r = res.data;
        setName(r.name || "");
        setIngredients(
          Array.isArray(r.ingredients) ? r.ingredients.join(", ") : r.ingredients || ""
        );
        setInstructions(
          Array.isArray(r.instructions)
            ? r.instructions.join(". ")
            : r.instructions || ""
        );
      } catch (err) {
        console.error(err);
        alert("Error loading recipe");
      } finally {
        setLoading(false);
      }
    }
    fetchRecipe();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await apiClient.put(`/recipes/${id}`, {
        name,
        ingredients: ingredients.split(",").map((i) => i.trim()),
        instructions: instructions.split(".").map((s) => s.trim()),
      });
      alert("Recipe updated!");
      navigate("/recipes");
    } catch (err) {
      console.error(err);
      alert("Error updating recipe");
    }
  }

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <Navbar />
        <p>Loading recipe...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", background: "#FFF7F2", minHeight: "100vh" }}>
      <Navbar />
      <h1 style={{ color: "#C97C5D", marginBottom: "20px" }}>Edit Recipe</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: "500px",
          background: "white",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          border: "1px solid #F3D2C1",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        <input
          type="text"
          placeholder="Recipe name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #E0E0E0",
          }}
        />

        <textarea
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          rows={3}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #E0E0E0",
          }}
        />

        <textarea
          placeholder="Instructions (separate sentences with periods)"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
          rows={4}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #E0E0E0",
          }}
        />

        <button
          type="submit"
          style={{
            marginTop: "8px",
            background: "linear-gradient(135deg, #F4A261, #E76F51)",
            color: "white",
            border: "none",
            borderRadius: "999px",
            padding: "10px 16px",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
