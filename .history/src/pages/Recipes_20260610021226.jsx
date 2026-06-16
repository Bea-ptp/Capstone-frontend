import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Filters from "../components/Filters";
import RecipeCard from "../components/RecipeCard";
import { useRecipes } from "../hooks/useRecipes.js";

export default function Recipes() {
  const { filteredRecipes, setSearch, setFilter } = useRecipes();

  return (
    <Layout>
      <Navbar />

      <div className="space-y-6">
        <SearchBar onSearch={setSearch} />
        <Filters onFilter={setFilter} />

        <div className="grid gap-6">
          {filteredRecipes?.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      </div>
    </Layout>
  );
}