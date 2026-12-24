import { Link } from "react-router-dom";
import { useFav } from "../context/FavContext";

function Favourites() {
  const { favourites, toggleFav } = useFav();

  if (favourites.length === 0) return <h2>No favourites yet! Go save some ❤️</h2>;

  return (
    <div>
      <h2>My Favourites</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px" }}>
        {favourites.map((meal) => (
          <div key={meal.idMeal} style={{ border: "1px solid #ccc", padding: "10px", width: "220px" }}>
            <Link to={`/recipes/${meal.idMeal}`}>
              <img src={meal.strMealThumb} alt={meal.strMeal} width="100%" />
              <h3>{meal.strMeal}</h3>
            </Link>
            <button onClick={() => toggleFav(meal)}>Remove ❌</button>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Favourites;
