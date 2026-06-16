import { useState } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AddRecipe() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await apiClient.post("/recipes", {
        name,
        ingredients: ingredients.split(",").map((i) => i.trim()),
        instructions: instructions.split(".").map((s) => s.trim()),
      });

      alert("Recipe added!");
      navigate("/recipes");
    } catch (err) {
      alert("Error adding recipe");
    }
  }

  return (
    <div>
      <Navbar />
      <h1>Add Recipe</h1>
      <input
  type="file"
  accept="image/*"
  onChange={(e) => setImage(e.target.files[0])}
  style={{
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #E0E0E0",
    background: "white",
  }}
/>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Recipe name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <textarea
          placeholder="Ingredients (comma separated)"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />

        <textarea
          placeholder="Instructions (separate sentences with periods)"
          value={instructions}
          onChange={(e) => setInstructions(e.target.value)}
        />

        <button type="submit">Add Recipe</button>
      </form>
    </div>
  );
}