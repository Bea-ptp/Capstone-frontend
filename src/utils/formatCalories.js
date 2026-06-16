export function formatCalories(calories) {
  if (!calories && calories !== 0) return 'N/A';
  return `${calories} kcal`; 
}