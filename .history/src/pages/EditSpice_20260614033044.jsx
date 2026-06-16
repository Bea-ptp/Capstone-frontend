import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

import { getRecipe, updateRecipe } from "../api/recipes";

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load recipe on mount
  useEffect(() => {
    async function load() {
      try {
        const res = await getRecipe(id);
        setName(res.data.name);
        setIngredients(res.data.ingredients);
        setInstructions(res.data.instructions);
      } catch (err) {
        toast.error("Failed to load recipe");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);

    try {
      await updateRecipe(id, {
        name,
        ingredients,
        instructions,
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
            required
          />

          <textarea
            placeholder="Ingredients"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            required
          />

          <textarea
            placeholder="Instructions"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            required
          />

          <button disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </>
  );
}