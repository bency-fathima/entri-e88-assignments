import { useNavigate } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

export default function RecipeCard({ recipe }) {
  const navigate = useNavigate();
  const { isFavourite, toggleFavourite } = useFavourites();
  const saved = isFavourite(recipe.idMeal);

  return (
    <div className="card" onClick={() => navigate(`/recipes/${recipe.idMeal}`)}>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <div className="card-body">
        <h3>{recipe.strMeal}</h3>
        <p className="muted">{recipe.strCategory} · {recipe.strArea}</p>
        <button
          className={saved ? "btn btn-saved" : "btn"}
          onClick={(e) => {
            e.stopPropagation(); // don't trigger card navigation
            toggleFavourite(recipe);
          }}
        >
          {saved ? "Remove from Favourites" : "Save to Favourites"}
        </button>
      </div>
    </div>
  );
}
