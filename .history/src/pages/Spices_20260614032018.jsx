import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Spices() {
  const [spices, setSpices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function loadSpices() {
      try {
        const res = await apiClient.get("/spices");
        setSpices(res.data);
      } catch (err) {
        setError("Failed to load spices");
        toast.error("Failed to load spices");
      } finally {
        setLoading(false);
      }
    }

    loadSpices();
  }, []);

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Spices</h1>

        {loading && <p>Loading spices...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && spices.length === 0 && (
          <p>No spices yet. Add one!</p>
        )}

        <div className="recipe-list">
          {spices.map((spice) => (
            <div key={spice._id} className="recipe-card">
              <h2>{spice.name}</h2>
              <p><strong>Origin:</strong> {spice.origin}</p>
              <p><strong>Flavor:</strong> {spice.flavor}</p>

              <button onClick={() => navigate(`/edit-spice/${spice._id}`)}>
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}