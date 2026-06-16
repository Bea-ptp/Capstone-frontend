import { useState } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function AddSpice() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [heatLevel, setHeatLevel] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await apiClient.post("/spices", {
        name,
        origin,
        heatLevel,
      });

      alert("Spice added!");
      navigate("/spices");
    } catch (err) {
      alert("Error adding spice");
    }
  }

  return (
    <div>
      <Navbar />
      <h1>Add Spice</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Spice name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Origin (e.g., India, Caribbean)"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
        />

        <input
          type="text"
          placeholder="Heat level (1–10)"
          value={heatLevel}
          onChange={(e) => setHeatLevel(e.target.value)}
        />

        <button type="submit">Add Spice</button>
      </form>
    </div>
  );
}