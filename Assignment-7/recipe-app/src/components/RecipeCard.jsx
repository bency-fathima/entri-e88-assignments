import { Link } from "react-router-dom";

function RecipeCard({ recipe, favourites, addFavourite, removeFavourite }) {
  const isFavourite = favourites.some((item) => item.idMeal === recipe.idMeal);

  return (
    <div className="recipe-card">
      <Link to={`/recipes/${recipe.idMeal}`}>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} />

        <h3>{recipe.strMeal}</h3>
      </Link>

      <p>{recipe.strCategory}</p>

      <button
        onClick={() =>
          isFavourite ? removeFavourite(recipe.idMeal) : addFavourite(recipe)
        }
      >
        {isFavourite ? "Remove from Favourites" : "Save to Favourites"}
      </button>
    </div>
  );
}

export default RecipeCard;
