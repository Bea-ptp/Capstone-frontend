import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button onClick={() => navigate("/home")}>Home</button>
        <button onClick={() => navigate("/recipes")}>Recipes</button>
        <button onClick={() => navigate("/spices")}>Spices</button>
        <button onClick={() => navigate("/add-recipe")}>Add Recipe</button>
        <button onClick={() => navigate("/add-spice")}>Add Spice</button>
      </div>

      <div className="nav-right">
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
    <input
  type="text"
  placeholder="Search recipes & spices..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="search-input"
/>
  );
}