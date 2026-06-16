import { useState } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AddRecipe() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [instructions, setInstructions] = useState("");

  // ⭐ NEW: image state
  const [image, setImage] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      // ⭐ NEW: FormData for image upload
      const formData = new FormData();
      formData.append("name", name);
      formData.append("ingredients", ingredients);
      formData.append("instructions", instructions);
      if (image) formData.append("image", image);

      await apiClient.post("/recipes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Recipe added!");
      navigate("/recipes");
    } catch (err) {
      console.error(err);
      alert("Error adding recipe");
    }
  }

  return (
    <div style={{ padding: "20px", background: "#FFF7F2", minHeight: "100vh" }}>
      <Navbar />
      <h1 style={{ color: "#C97C5D", marginBottom: "20px" }}>Add Recipe</h1>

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

        {/* ⭐ NEW: Image upload input */}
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

        {/* ⭐ NEW: Image preview */}
        {image && (
          <img
            src={URL.createObjectURL(image)}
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
          Add Recipe
        </button>
      </form>
    </div>
  );
}