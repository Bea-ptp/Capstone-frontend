import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

export default function AddRecipe() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");        // FIXED
  const [category, setCategory] = useState("");  // FIXED
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await apiClient.post("/recipes", {
        name,
        ingredients,
        instructions,
        image,      // FIXED
        category,   // FIXED
      });

      toast.success("Recipe added successfully!");
      navigate("/recipes");
    } catch (err) {
      toast.error("Failed to add recipe");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Add Recipe</h1>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Recipe name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Ingredients"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
          />

          <textarea
            placeholder="Instructions"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          {/* ⭐ PUT THE CATEGORY SELECT RIGHT HERE */}
  <select value={category} onChange={(e) => setCategory(e.target.value)}>
    <option value="">Select category</option>
    <option value="Breakfast">Breakfast</option>
    <option value="Lunch">Lunch</option>
    <option value="Dinner">Dinner</option>
    <option value="Dessert">Dessert</option>
    <option value="Snack">Snack</option>
    <option value="Vegan">Vegan</option>
    <option value="Spicy">Spicy</option>
  </select>

  <button disabled={loading}>
    {loading ? "Saving..." : "Add Recipe"}
  </button>
</form>

          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Select category</option>
            <option value="Breakfast">Breakfast</option>
            <option value="Lunch">Lunch</option>
            <option value="Dinner">Dinner</option>
            <option value="Dessert">Dessert</option>
            <option value="Snack">Snack</option>
            <option value="Vegan">Vegan</option>
            <option value="Spicy">Spicy</option>
          </select>

          <button disabled={loading}>
            {loading ? "Saving..." : "Add Recipe"}
          </button>
        </form>
      </div>
    </>
  );
}