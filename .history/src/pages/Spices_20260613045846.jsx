import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function Spices() {
  const [spices, setSpices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  async function fetchSpices() {
    try {
      const res = await apiClient.get("/spices");
      setSpices(res.data);
    } catch (err) {
      console.error(err);
      alert("Error loading spices");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSpices();
  }, []);

  // ⭐ DELETE SPICE
  async function handleDelete(id) {
    if (!window.confirm("Delete this spice?")) return;

    try {
      await apiClient.delete(`/spices/${id}`);
      setSpices((prev) => prev.filter((s) => s._id !== id));
    } catch (err) {
      console.error(err);
      alert("Error deleting spice");
    }
  }

  // ⭐ LOADING SKELETON
  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <Navbar />
        <Skeleton height={40} width={200} />

        <div style={{ marginTop: "20px" }}>
          <Skeleton height={200} count={3} style={{ marginBottom: "20px" }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", background: "#FFF7F2", minHeight: "100vh" }}>
      <Navbar />
      <h1 style={{ color: "#C97C5D", marginBottom: "20px" }}>Spices</h1>

      {spices.length === 0 && <p>No spices yet. Add one!</p>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "20px",
        }}
      >
        {spices.map((spice) => (
          <div
            key={spice._id}
            style={{
              background: "white",
              borderRadius: "16px",
              padding: "16px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
              border: "1px solid #F3D2C1",
            }}
          >
            <h2 style={{ color: "#C97C5D", marginBottom: "8px" }}>
              {spice.name}
            </h2>

            {spice.origin && (
              <p style={{ fontSize: "14px", color: "#555" }}>
                <strong>Origin:</strong> {spice.origin}
              </p>
            )}

            {spice.heatLevel && (
              <p style={{ fontSize: "14px", color: "#555" }}>
                <strong>Heat level:</strong> {spice.heatLevel}
              </p>
            )}

            <div style={{ marginTop: "12px", display: "flex", gap: "10px" }}>
              {/* ⭐ EDIT BUTTON */}
              <button
                onClick={() => navigate(`/edit-spice/${spice._id}`)}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg, #9B5DE5, #F15BB5)",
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

              {/* ⭐ DELETE BUTTON */}
              <button
                onClick={() => handleDelete(spice._id)}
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
     