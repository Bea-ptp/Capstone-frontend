import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import toast from "react-hot-toast";

import { getSpice, updateSpice } from "../api/spices";

export default function EditSpice() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [origin, setOrigin] = useState("");
  const [flavor, setFlavor] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load spice on mount
  useEffect(() => {
    async function load() {
      try {
        const res = await getSpice(id);
        setName(res.data.name);
        setOrigin(res.data.origin);
        setFlavor(res.data.flavor);
      } catch (err) {
        toast.error("Failed to load spice");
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
      await updateSpice(id, {
        name,
        origin,
        flavor,
      });

      toast.success("Spice updated!");
      navigate("/spices");
    } catch (err) {
      toast.error("Failed to update spice");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="page-container">
          <p>Loading spice...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="page-container">
        <h1>Edit Spice</h1>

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
            placeholder="Origin"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            required
          />

          <textarea
            placeholder="Flavor profile"
            value={flavor}
            onChange={(e) => setFlavor(e.target.value)}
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