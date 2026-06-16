import { useEffect, useState } from "react";
import { getFavorites, addFavorite, removeFavorite } from "../api/favorites";

export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  // Load favorites on mount
  useEffect(() => {
    async function load() {
      try {
        const data = await getFavorites();
        setFavorites(data.map((f) => f._id)); // store only IDs
      } catch (err) {
        console.error("Failed to load favorites");
      }
    }
    load();
  }, []);

  // Toggle favorite
  async function toggleFavorite(id) {
    try {
      if (favorites.includes(id)) {
        await removeFavorite(id);
        setFavorites(favorites.filter((f) => f !== id));
      } else {
        await addFavorite(id);
        setFavorites([...favorites, id]);
      }
    } catch (err) {
      console.error("Failed to toggle favorite");
    }
  }

  return { favorites, toggleFavorite };
}