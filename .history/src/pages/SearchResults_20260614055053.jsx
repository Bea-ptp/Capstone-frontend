import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getRecipes } from "../api/recipes";
import { getSpices } from "../api/spices";

export default function SearchResults() {
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q") || "";

  const [recipes, setRecipes] = useState([]);
  const [spices, setSpices] = useState([]);

  useEffect(() => {
    async function load() {
      const r = await getRecipes();
      const s = await getSpices();
      setRecipes(r.data);
      setSpices(s.data);
    }
    load();
  }, []);

  const filteredRecipes = recipes.filter((r) =>
    r.name.toLowerCase().includes(query.toLowerCase())
  );

  const filteredSpices = spices.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="page-container">
      <Navbar />

      <h1>Search Results for: "{query}"</h1>

      <h2>Recipes</h2>
      {filteredRecipes.length === 0 && <p>No matching recipes.</p>}
      {filteredRecipes.map((r) => (
        <div key={r._id} className="recipe-card">
          <h3>{r.name}</h3>
          <p>{r.ingredients}</p>
        </div>
      ))}

      <h2>Spices</h2>
      {filteredSpices.length === 0 && <p>No matching spices.</p>}
      {filteredSpices.map((s) => (
        <div key={s._id} className="recipe-card">
          <h3>{s.name}</h3>
          <p>{s.origin}</p>
        </div>
      ))}
    </div>
  );
  