import { Link } from "react-router-dom";
import { formatCalories } from "../utils/formatCalories";

export default function RecipeCard({ recipe }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow transition hover:shadow-lg space-y-2">

      <h3 className="text-xl font-semibold">{recipe.title}</h3>

      {recipe.calories && (
        <p className="text-[var(--accent)] font-medium">
          {formatCalories(recipe.calories)}
        </p>
      )}

      {recipe.difficulty && (
        <p className="text-[var(--secondary)] font-medium">
          Difficulty: {recipe.difficulty}
        </p>
      )}

      {recipe.description && (
        <p className="text-gray-600 text-sm">{recipe.description}</p>
      )}

      <Link
        to={`/recipes/${recipe._id}`}
        className="text-[var(--primary)] font-semibold hover:underline"
      >
        View Details →
      </Link>
    </div>
  );
}