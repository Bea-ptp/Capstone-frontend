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

    // Redirect to search results page
    navigate(`/search?q=${encodeURIComponent(value)}`);
  }

  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <button onClick={() => navigate("/home")}>Home</button>
          <button onClick={() => navigate("/recipes")}>Recipes</button>
          <button onClick={() => navigate("/spices")}>Spices</button>
          <button onClick={() => navigate("/add-recipe")}>Add Recipe</button>
          <button onClick={() => navigate("/add-spice")}>Add Spice</button>

          {/*/ FAVORITES BUTTON*/}
          <button onClick={() => navigate("/favorites")} className="nav-fav">
            ★ Favorites
          </button>
        </div>

         <div className="nav-title">🥄 Spice & Spoon</div>

        <div className="nav-right">
          <button onClick={handleLogout} className="logout-btn">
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
        className="search-input"
      />
    </>
  );
}