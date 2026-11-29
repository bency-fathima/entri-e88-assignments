
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

import useRecipes from "../hooks/useRecipes";
import RecipeCard from "../components/RecipeCard";

function Recipes({
  favourites,
  addFavourite,
  removeFavourite
}) {

  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";

  const [search, setSearch] = useState(category);

  const [submittedQuery, setSubmittedQuery] = useState("");

  const query = category
    ? `category:${category}`
    : submittedQuery;

  const { data, loading, error } = useRecipes(query);

  const handleSubmit = (e) => {
    e.preventDefault();

    setSearchParams({});

    setSubmittedQuery(search.trim());
  };

  return (
    <div className="container">

      <h1>Search Recipes 🍲</h1>

      {category && (
        <p>
          Selected Category: <strong>{category}</strong>
        </p>
      )}

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button type="submit">
          Search
        </button>

      </form>

      {loading && (
        <div className="spinner"></div>
      )}

      {error && (
        <p>{error}</p>
      )}

      {!loading && !error && query && data.length === 0 && (
        <p>No recipes found.</p>
      )}

      <div className="recipe-grid">

        {data.map((recipe) => (
          <RecipeCard
            key={recipe.idMeal}
            recipe={recipe}
            favourites={favourites}
            addFavourite={addFavourite}
            removeFavourite={removeFavourite}
          />
        ))}

      </div>

    </div>
  );
}

export default Recipes;
