import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ⭐ Load recipe on page load
  useEffect(() => {
    async function loadRecipe() {
      try {
        const res = await apiClient.get(`/recipes/${id}`);

        setName(res.data.name);
        setIngredients(res.data.ingredients);
        setInstructions(res.data.instructions);
        setImage(res.data.image || "");
        setCategory(res.data.category || "");
      } catch (err) {
        toast.error("Failed to load recipe");
      } finally {
        setLoading(false);
      }
    }

    loadRecipe();
  }, [id]);

  // ⭐ Handle form submit
  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    try {
      await apiClient.put(`/recipes/${id}`, {
        name,
        ingredients,
        instructions,
        image,
        category,
      });

      toast.success("Recipe updated!");
      navigate("/recipes");
    } catch (err) {
      toast.error("Failed to update recipe");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <p>Loading recipe...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Edit Recipe</h1>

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
           {image && (
          <img
          src={image}
          alt="Preview"
          className="preview-image"
          />
         )}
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

          <button disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </>
  );
}