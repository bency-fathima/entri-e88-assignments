import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";
import RecipeCard from "../components/RecipeCard";

export default function Favourites() {
  const { favourites } = useFavourites();

  return (
    <section>
      <h2>Your Favourites</h2>
      {favourites.length === 0 ? (
        <p className="muted">
          Nothing saved yet. <Link to="/recipes">Find some recipes</Link>.
        </p>
      ) : (
        <div className="grid">
          {favourites.map((r) => <RecipeCard key={r.idMeal} recipe={r} />)}
        </div>
      )}
    </section>
  );
}
