import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function RecipeDetail() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => {
        setMeal(res.data.meals[0]);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!meal) return <p>Recipe not found</p>;

  return (
    <div>
      <h2>{meal.strMeal}</h2>
      <img src={meal.strMealThumb} alt={meal.strMeal} width="300" />
      <p><b>Category:</b> {meal.strCategory} | <b>Area:</b> {meal.strArea}</p>
      <p>{meal.strInstructions}</p>
      <a href={meal.strYoutube} target="_blank" rel="noreferrer">Watch on YouTube</a>
    </div>
  );
}
export default RecipeDetail;
