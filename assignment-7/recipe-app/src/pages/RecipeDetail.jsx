import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const RecipeDetail = () => {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchRecipeDetail = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await axios.get(
                    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
                );
                setRecipe(res.data.meals ? res.data.meals[0] : null);
            } catch (err) {
                setError("Failed to load recipe details.");
            } finally {
                setLoading(false);
            }
        };

        fetchRecipeDetail();
    }, [id]);

    if (loading) return <div className="spinner"></div>;
    if (error) return <p className="error">{error}</p>;
    if (!recipe) return <p className="page">Recipe not found.</p>;

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];
        if (ingredient && ingredient.trim()) {
            ingredients.push(`${ingredient} - ${measure}`);
        }
    }

    return (
        <div className="page detail-page">
            <h2>{recipe.strMeal}</h2>
            <p>
                <strong>Category:</strong> {recipe.strCategory} | <strong>Area:</strong>{" "}
                {recipe.strArea}
            </p>
            <img
                src={recipe.strMealThumb}
                alt={recipe.strMeal}
                className="detail-img"
            />

            <h3>Ingredients</h3>
            <ul>
                {ingredients.map((item, idx) => (
                    <li key={idx}>{item}</li>
                ))}
            </ul>

            <h3>Instructions</h3>
            <p className="instructions">{recipe.strInstructions}</p>
        </div>
    );
};

export default RecipeDetail;