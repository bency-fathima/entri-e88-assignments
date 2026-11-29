
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function RecipeDetail() {

  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        const meal = response.data.meals?.[0];

        if (!meal) {
          throw new Error("Recipe not found");
        }

        setRecipe(meal);

      } catch{
        setError("Unable to load recipe details.");

      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();

  }, [id]);

  if (loading) {
    return <div className="container recipe-detail"><div className="spinner"></div></div>;
  }

  if (error) {
    return <div className="container recipe-detail"><p>{error}</p></div>;
  }

  if (!recipe) {
    return <div className="container recipe-detail"><p>Recipe not found.</p></div>;
  }

  return (
    <div className="container recipe-detail">

      <h1>{recipe.strMeal}</h1>

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
      />

      <h3>Category: {recipe.strCategory}</h3>

      <h3>Area: {recipe.strArea}</h3>

      <h2>Ingredients</h2>

      <ul>
        {Array.from({ length: 20 }, (_, index) => {

          const ingredient =
            recipe[`strIngredient${index + 1}`];

          const measure =
            recipe[`strMeasure${index + 1}`];

          return ingredient?.trim() ? (
            <li key={index}>
              {ingredient} - {measure}
            </li>
          ) : null;

        })}
      </ul>

      <h2>Instructions</h2>

      <p>{recipe.strInstructions}</p>

    </div>
  );
}

export default RecipeDetail;
