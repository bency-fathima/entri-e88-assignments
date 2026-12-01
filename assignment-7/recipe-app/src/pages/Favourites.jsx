import { useNavigate } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContect";

const Favourites = () => {
    const { favourites, removeFavourite } = useFavourites();
    const navigate = useNavigate();

    return (
        <div className="page">
            <h2>My Favourites</h2>

            {favourites.length === 0 ? (
                <p>No favourite recipes saved yet.</p>
            ) : (
                <div className="card-grid">
                    {favourites.map((recipe) => (
                        <div
                            key={recipe.idMeal}
                            className="card"
                            onClick={() => navigate(`/recipes/${recipe.idMeal}`)}
                        >
                            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                            <div className="card-body">
                                <h3>{recipe.strMeal}</h3>
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFavourite(recipe.idMeal);
                                    }}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Favourites;