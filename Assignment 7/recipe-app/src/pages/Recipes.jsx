import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipes";
import RecipeCard from "../components/RecipeCard";
import Spinner from "../components/Spinner";

export default function Recipes() {
  // Submitted query lives in the URL so results survive back-navigation.
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [input, setInput] = useState(query); // controlled input
  const { data, loading, error } = useRecipes(query);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(input.trim() ? { q: input.trim() } : {});
  };

  return (
    <section>
      <h2>Recipes</h2>
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search e.g. chicken, pasta, cake..."
        />
        <button type="submit" className="btn">Search</button>
      </form>

      {loading && <Spinner />}
      {error && <p className="error">Failed to load recipes: {error}</p>}
      {!loading && !error && query && data.length === 0 && (
        <p className="muted">No recipes found for "{query}".</p>
      )}
      {!query && <p className="muted">Type something above to search.</p>}

      <div className="grid">
        {data.map((r) => (
          <RecipeCard key={r.idMeal} recipe={r} />
        ))}
      </div>
    </section>
  );
}
