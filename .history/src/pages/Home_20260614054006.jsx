import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { getRecipes } from "../api/recipes";
import { getSpices } from "../api/spices";

export default function Home() {
  const [search, setSearch] = useState("");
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
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  const filteredSpices = spices.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container">
      <Navbar onSearch={setSearch} />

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
}