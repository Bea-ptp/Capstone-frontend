import Layout from "../components/Layout";
import Navbar from "../components/Navbar";
import RecipeCard from "../components/RecipeCard";
import useFavorites from "../hooks/useFavorites";

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <Layout>
      <Navbar />

      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Your Favorite Recipes</h1>

        {favorites.length === 0 ? (
          <p>You have no favorite recipes yet.</p>
        ) : (
          <div className="grid gap-6">
            {favorites.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}