export default function Filters({ onFilter }) {
  return (
    <div className="flex gap-2">
      <select
        onChange={(e) => onFilter(e.target.value)}
        className="p-2 border rounded"
      >
        <option value="all">All</option>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>
    </div>
  );
}