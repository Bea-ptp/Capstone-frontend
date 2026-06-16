export function filterRecipes(recipes, searchTerm) {
    if (!searchTerm) return recipes; 

    return recipes.filter(r =>
        r.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
}