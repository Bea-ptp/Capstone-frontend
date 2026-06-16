import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  // Load favorites on mount
  useEffect(() => {
    async function loadFavorites() {
      try {
        const res = await apiClient.get("/favorites");
        setFavorites(res.data.map((f) => f._id)); // store only IDs
      } catch (err) {
        console.error("Failed to load favorites");
      }
    }
    loadFavorites();
  }, []);

  // Toggle favorite
  async function toggleFavorite(id) {
    try {
      if (favorites.includes(id)) {
        await apiClient.delete(`/favorites/${id}`);
        setFavorites(favorites.filter((f) => f !== id));
      } else {
        await apiClient.post(`/favorites/${id}`);
        setFavorites([...favorites, id]);
      }
    } catch (err) {
      console.error("Failed to toggle favorite");
    }
  }

  return { favorites, toggleFavorite };
}