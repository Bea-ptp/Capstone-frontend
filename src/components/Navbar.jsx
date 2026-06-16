import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  function handleSearchChange(e) {
    const value = e.target.value;
    setSearch(value);
    navigate(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 28px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          backdropFilter: "blur(6px)",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
          fontSize: "1.1rem",
          fontWeight: "500",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", gap: "14px" }}>
          <button onClick={() => navigate("/home")}>Home</button>
          <button onClick={() => navigate("/recipes")}>Recipes</button>
          <button onClick={() => navigate("/spices")}>Spices</button>
          <button onClick={() => navigate("/add-recipe")}>Add Recipe</button>
          <button onClick={() => navigate("/add-spice")}>Add Spice</button>
          <button onClick={() => navigate("/favorites")} style={{ fontWeight: "bold", color: "#ff9800" }}>
            ★ Favorites
          </button>
        </div>

        <div style={{ fontSize: "1.6rem", fontWeight: "700", color: "#d35400" }}>
          🥄 Spice & Spoon
        </div>

        <div>
          <button
            onClick={handleLogout}
            style={{
              backgroundColor: "#d35400",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      {/* SEARCH BAR */}
      <input
        type="text"
        placeholder="Search recipes & spices..."
        value={search}
        onChange={handleSearchChange}
        style={{
          width: "100%",
          padding: "12px 16px",
          marginTop: "10px",
          fontSize: "1rem",
          borderRadius: "6px",
          border: "1px solid #ccc",
          outline: "none",
        }}
      />
    </>
  );
}