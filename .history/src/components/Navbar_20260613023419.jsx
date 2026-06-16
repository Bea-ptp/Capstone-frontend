import { Link } from "react-router-dom";

export default function Navbar() {
  // Logout function
  function handleLogout() {
    localStorage.removeItem("token");   // remove token
    window.location.href = "/login";    // redirect to login
  }

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "16px",
        background: "white",
        borderRadius: "12px",
        marginBottom: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      {/* Left side: App name */}
      <Link
        to="/home"
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          color: "#C97C5D",
          textDecoration: "none",
        }}
      >
        Recipe App
      </Link>

      {/* Right side: Navigation links + Logout */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/recipes" style={{ textDecoration: "none", color: "#333" }}>
          Recipes
        </Link>

        <Link to="/spices" style={{ textDecoration: "none", color: "#333" }}>
          Spices
        </Link>

        {/* ⭐ NEW LINKS */}
        <Link to="/add-recipe" style={{ textDecoration: "none", color: "#333" }}>
          Add Recipe
        </Link>

        <Link to="/add-spice" style={{ textDecoration: "none", color: "#333" }}>
          Add Spice
        </Link>

        <button
          onClick={handleLogout}
          style={{
            background: "#C97C5D",
            color: "white",
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}