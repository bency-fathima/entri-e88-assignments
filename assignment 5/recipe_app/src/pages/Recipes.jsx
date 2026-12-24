import { useState } from "react";
import { Link } from "react-router-dom";
import useRecipes from "../hooks/useRecipes";
import { useFav } from "../context/FavContext";

function Recipes() {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("chicken"); 
  const { data, loading, error } = useRecipes(query);
  const { favourites, toggleFav } = useFav();

  const handleSubmit = (e) => {
    e.preventDefault();
    setQuery(input);
  };

  return (
    <div>
      <h2>Search Recipes</h2>
      {/* Controlled Input */}
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search recipe..."
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p>Loading... 🌀</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {!loading && data.length === 0 && <p>No recipes found</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "20px" }}>
        {data.map((meal) => {
          const isFav = favourites.some((m) => m.idMeal === meal.idMeal);
          return (
            <div key={meal.idMeal} style={{ border: "1px solid #ccc", padding: "10px", width: "220px" }}>
              <Link to={`/recipes/${meal.idMeal}`}>
                <img src={meal.strMealThumb} alt={meal.strMeal} width="100%" />
                <h3>{meal.strMeal}</h3>
              </Link>
              <button onClick={() => toggleFav(meal)}>
                {isFav ? "❤️ Remove from Favourites" : "🤍 Save to Favourites"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Recipes;
