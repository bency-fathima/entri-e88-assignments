
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./page/Home";
import Recipes from "./page/Recipes"
import RecipeDetail from "./page/RecipesDeatils";
import Favourites from "./page/Favourites";
import Navbar from "./components/Navbar";
function App() {

  const [favourites, setFavourites] = useState([]);

  const addFavourite = (recipe) => {
    setFavourites((prev) => {
      const alreadyExists = prev.some(
        (item) => item.idMeal === recipe.idMeal
      );

      if (alreadyExists) return prev;

      return [...prev, recipe];
    });
  };

  const removeFavourite = (id) => {
    setFavourites((prev) =>
      prev.filter((item) => item.idMeal !== id)
    );
  };

  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/recipes"
          element={
            <Recipes
              favourites={favourites}
              addFavourite={addFavourite}
              removeFavourite={removeFavourite}
            />
          }
        />

        <Route
          path="/recipes/:id"
          element={<RecipeDetail />}
        />

        <Route
          path="/favourites"
          element={
            <Favourites
              favourites={favourites}
              removeFavourite={removeFavourite}
            />
          }
        />

      </Routes>
    </>
  );
}

export default App;
