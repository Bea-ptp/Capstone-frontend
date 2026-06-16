import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import toast from "react-hot-toast";

export default function EditRecipe() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");
  const [image, setImage] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecipe() {
      try {
        const res = await apiClient.get(`/recipes/${id}`);
        const r = res.data;

        setName(r.name || "");
        setIngredients(
          Array.isArray(r.ingredients)
            ? r.ingredients.join(", ")
            : r.ingredients || ""
        );
        setInstructions(
          Array.isArray(r.instructions)
            ? r.instructions.join(". ")
            : r.instructions || ""
        );
        setExistingImage(r.image || null);
      } catch (err) {
        console.error(err);
        toast.error("Error loading recipe");
      } finally {
        setLoading(false);
      }
    }

    fetchRecipe();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("ingredients", ingredients);
      formData.append("instructions", instructions);
      if (image) formData.append("image", image);

      await apiClient.put(`/recipes/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Recipe updated!");
      navigate("/recipes");
    } catch (err) {
      console.error(err);
      toast.error("Error updating recipe");
    }
  }

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <Navbar />
        <Skeleton height={40} width={200} />
        <div style={{ marginTop: "20px" }}>
          <Skeleton height={220} count={1} />
        </div>
      </div>
    );
  }

  const previewImage = image
    ? URL.createObjectURL(image)
    : existingImage
    ? `http://localhost:5000${existingImage}`
    : null;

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

        {previewImage && (
          <img
            src={previewImage}
            alt="Preview"
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "12px",
              marginTop: "10px",
              border: "1px solid #F3D2C1",
            }}
          />
        )}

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
