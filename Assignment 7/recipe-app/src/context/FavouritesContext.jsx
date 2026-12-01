import { createContext, useContext, useState, useEffect } from "react";

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  // State lives above the router pages, so it survives navigation.
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favourites")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const isFavourite = (id) => favourites.some((r) => r.idMeal === id);

  const toggleFavourite = (recipe) =>
    setFavourites((prev) =>
      prev.some((r) => r.idMeal === recipe.idMeal)
        ? prev.filter((r) => r.idMeal !== recipe.idMeal)
        : [...prev, recipe]
    );

  return (
    <FavouritesContext.Provider value={{ favourites, isFavourite, toggleFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export const useFavourites = () => useContext(FavouritesContext);
