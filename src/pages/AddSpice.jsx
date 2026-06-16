import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

export default function AddSpice() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [flavor, setFlavor] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await apiClient.post("/spices", {
        name,
        origin,
        flavor,
      });

      toast.success("Spice added successfully!");
      navigate("/spices");
    } catch (err) {
      toast.error("Failed to add spice");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Add Spice</h1>

        <form className="form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Spice name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Origin (e.g. India, Morocco)"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            required
          />

          <textarea
            placeholder="Flavor profile (e.g. sweet, smoky, spicy)"
            value={flavor}
            onChange={(e) => setFlavor(e.target.value)}
            required
          />

          <button disabled={loading}>
            {loading ? "Saving..." : "Add Spice"}
          </button>
        </form>
      </div>
    </>
  );
}