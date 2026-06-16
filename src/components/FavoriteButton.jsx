export default function FavoriteButton({ isFavorite, onToggle}) {
    return (
        <button onClick={onToggle}>
            {isFavorite ? "Remove Favorite" : "Add to Favorites"}
        </button>

    ); 
} 