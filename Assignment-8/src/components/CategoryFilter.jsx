export default function CategoryFilter({ categories, selected, onChange }) {
  return (
    <div className="category-filter" aria-label="Filter by category">
      <button
        type="button"
        className={`filter-chip${selected === "all" ? " selected" : ""}`}
        onClick={() => onChange("all")}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          type="button"
          key={category}
          className={`filter-chip${selected === category ? " selected" : ""}`}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
