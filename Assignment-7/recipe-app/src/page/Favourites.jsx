
import RecipeCard from "../components/RecipeCard";

function Favourites({ favourites, removeFavourite }) {

  return (
    <div className="container">

      <h1>My Favourite Recipes</h1>

      {favourites.length === 0 ? (
        <p>No favourite recipes saved yet.</p>
      ) : (
        <div className="recipe-grid">

          {favourites.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
              favourites={favourites}
              addFavourite={() => {}}
              removeFavourite={removeFavourite}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default Favourites;
