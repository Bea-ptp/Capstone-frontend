import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function Recipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    apiClient.get("/recipes").then((res) => setRecipes(res.data));
  }, []);

  return (
    <div>
      <Navbar />
      <h1>Recipes</h1>

      {recipes.map((r) => (
        <div key={r._id}>{r.name}</div>
      ))}
    </div>
  );
}