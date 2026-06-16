import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import Navbar from "../components/Navbar";
import FavoriteButton from "../components/FavoriteButton";  
import NotesBox from "../components/NotesBox";

import { getRecipeById } from "../api/recipes";
import useFavorites from "../hooks/useFavorites";
import useNotes from "../hooks/useNotes";
import { formatCalories } from "../utils/formatCalories";
import Layout from "../components/Layout";

export default function RecipeDetails() {
  const { id } = useParams(); 
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { favorites, toggleFavorite } = useFavorites();
  const { notes, addNewNote, removeNote } = useNotes(id);

  const isFavorite = favorites.some((f) => f._id === id);

  useEffect(() => {
    getRecipeById(id)
      .then((data) => {
        setRecipe(data);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">Error loading recipe.</div>;
  if (!recipe) return <div className="p-4">Recipe not found.</div>;

  return (
    <Layout>
      <Navbar />

      <div className="space-y-6">

        {/* IMAGE */}
        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="w-full h-56 object-cover rounded-2xl shadow"
          />
        )}

        {/* TITLE */}
        <h1 className="text-3xl font-bold">{recipe.title}</h1>

        {/* FAVORITE BUTTON */}
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={() => toggleFavorite(id)}
        />

        {/* CALORIES */}
        {recipe.calories && (
          <p className="text-[var(--accent)] text-lg">
            Calories: {formatCalories(recipe.calories)}
          </p>
        )}
         {/* DIFFICULTY */}
        {recipe.difficulty && (
          <p className="text-[var(--secondary)] font-medium">
            Difficulty: {recipe.difficulty}
         </p>
        )}
        
        {/* INGREDIENTS */}
        <section className="bg-white p-4 rounded-xl shadow space-y-2">
          <h2 className="text-xl font-semibold">Ingredients</h2>
          <ul className="list-disc pl-6 space-y-1">
            {recipe.ingredients.map((i, index) => (
              <li key={index}>{i}</li>
            ))}
          </ul>
        </section>

        {/* STEPS */}
        <section className="bg-white p-4 rounded-xl shadow space-y-2">
          <h2 className="text-xl font-semibold">Steps</h2>
          <ol className="list-decimal pl-6 space-y-2">
            {recipe.steps.map((s, index) => (
              <li key={index}>{s}</li>
            ))}
          </ol>
        </section>

        {/* PHOTOS */}
        {recipe.photos && recipe.photos.length > 0 && (
          <section className="bg-white p-4 rounded-xl shadow space-y-2">
            <h2 className="text-xl font-semibold">Photos</h2>
            <div className="grid grid-cols-2 gap-6">
              {recipe.photos.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt="Recipe step"
                  className="rounded-xl shadow"
                />
              ))}
            </div>
          </section>
        )}

        {/* NOTES */}
        <NotesBox notes={notes} onAdd={addNewNote} onDelete={removeNote} />

      </div>
    </Layout>
  );
}
