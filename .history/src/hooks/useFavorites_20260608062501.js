import { useEffect, useState } from "react";
import { getFavorites, addFavorite, removeFavorite } from "../api/favorites";

export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    getFavorites().then(setFavorites);
  }, []);

  async function toggleFavorite(recipeId) {
    const isFav = favorites.some(f => f._id === recipeId);

    if (isFav) {
      await removeFavorite(recipeId);
    } else {
      await addFavorite(recipeId);
    }

    const updated = await getFavorites();
    setFavorites(updated);
  }

  return { favorites, toggleFavorite };
}