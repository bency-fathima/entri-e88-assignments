import { useParams, Link } from "react-router-dom";
import { useRecipe } from "../hooks/useRecipes";
import { useFavourites } from "../context/FavouritesContext";
import Spinner from "../components/Spinner";

export default function RecipeDetail() {
  const { id } = useParams();
  const { data: recipe, loading, error } = useRecipe(id);
  const { isFavourite, toggleFavourite } = useFavourites();

  if (loading) return <Spinner />;
  if (error) return <p className="error">Failed to load recipe: {error}</p>;
  if (!recipe) return <p>Recipe not found.</p>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = recipe[`strIngredient${i}`];
    if (name && name.trim()) ingredients.push(`${recipe[`strMeasure${i}`] || ""} ${name}`.trim());
  }

  const saved = isFavourite(recipe.idMeal);

  return (
    <article className="detail">
      <Link to="/recipes" className="muted">← Back to recipes</Link>
      <h1>{recipe.strMeal}</h1>
      <p className="muted">{recipe.strCategory} · {recipe.strArea}</p>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <button
        className={saved ? "btn btn-saved" : "btn"}
        onClick={() => toggleFavourite(recipe)}
      >
        {saved ? "Remove from Favourites" : "Save to Favourites"}
      </button>

      <h3>Ingredients</h3>
      <ul>
        {ingredients.map((item, i) => <li key={i}>{item}</li>)}
      </ul>

      <h3>Instructions</h3>
      <p className="instructions">{recipe.strInstructions}</p>
    </article>
  );
}
