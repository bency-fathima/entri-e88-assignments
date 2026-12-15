
export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="category-filter">
      {["all", ...categories].map((category) => (
        <button
          key={category}
          className={category === selected ? "chip active" : "chip"}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}