import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { getSpices } from "../api/spices"; // THIS IS THE NEW IMPORT
import { deleteSpice } from "../api/spices";

export default function Spices() {
  const [spices, setSpices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      try {
        const res = await getSpices();   // THIS IS WHERE YOU USE IT
        setSpices(res.data);
      } catch (err) {
        setError("Failed to load spices");
        toast.error("Failed to load spices");
      } finally {
        setLoading(false);
      }
    }

    load(); // CALL IT HERE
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
              <button
               onClick={async () => {
                 if (!confirm("Delete this spice?")) return;
                 await deleteSpice(spice._id);
                 setSpices(spices.filter((s) => s._id !== spice._id));
                 toast.success("Spice deleted!");
               }}
               style={{ background: "red", color: "white" }}
              >
              Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}