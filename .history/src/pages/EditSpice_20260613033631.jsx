import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";

export default function EditSpice() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [heatLevel, setHeatLevel] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSpice() {
      try {
        const res = await apiClient.get(`/spices/${id}`);
        const s = res.data;
        setName(s.name || "");
        setOrigin(s.origin || "");
        setHeatLevel(s.heatLevel || "");
      } catch (err) {
        console.error(err);
        alert("Error loading spice");
      } finally {
        setLoading(false);
      }
    }
    fetchSpice();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await apiClient.put(`/spices/${id}`, {
        name,
        origin,
        heatLevel,
      });
      alert("Spice updated!");
      navigate("/spices");
    } catch (err) {
      console.error(err);
      alert("Error updating spice");
    }
  }

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <Navbar />
        <p>Loading spice...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", background: "#FFF7F2", minHeight: "100vh" }}>
      <Navbar />
      <h1 style={{ color: "#C97C5D", marginBottom: "20px" }}>Edit Spice</h1>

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
          placeholder="Spice name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #E0E0E0",
          }}
        />

        <input
          type="text"
          placeholder="Origin"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #E0E0E0",
          }}
        />

        <input
          type="text"
          placeholder="Heat level"
          value={heatLevel}
          onChange={(e) => setHeatLevel(e.target.value)}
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
            background: "linear-gradient(135deg, #9B5DE5, #F15BB5)",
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