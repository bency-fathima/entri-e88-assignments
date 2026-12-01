import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useRecipes from "../hooks/useRecipes";
import { useFavourites } from "../context/FavouritesContect";

const Recipes = () => {
    const [inputValue, setInputValue] = useState("");
    const [query, setQuery] = useState("");
    const { data: recipes, loading, error } = useRecipes(query);
    const { addFavourite, isFavourite } = useFavourites();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setQuery(inputValue);
    };

    return (
        <div className="page">
            <h2>Search Recipes</h2>

            <form onSubmit={handleSubmit} className="search-form">
                <input
                    type="text"
                    placeholder="Search recipe name..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {loading && <div className="spinner"></div>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && query && recipes.length === 0 && (
                <p>No recipes found for "{query}".</p>
            )}

            <div className="card-grid">
                {recipes.map((recipe) => {
                    const saved = isFavourite(recipe.idMeal);
                    return (
                        <div
                            key={recipe.idMeal}
                            className="card"
                            onClick={() => navigate(`/recipes/${recipe.idMeal}`)}
                        >
                            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                            <div className="card-body">
                                <h3>{recipe.strMeal}</h3>
                                <p>
                                    {recipe.strCategory} • {recipe.strArea}
                                </p>
                                <button
                                    type="button"
                                    disabled={saved}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        addFavourite(recipe);
                                    }}
                                >
                                    {saved ? "Saved" : "Save to Favourites"}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Recipes;