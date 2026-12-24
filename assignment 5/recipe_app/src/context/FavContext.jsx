import { createContext, useContext, useState } from "react";

const FavContext = createContext();

export function FavProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  const toggleFav = (meal) => {
    setFavourites((prev) => {
      const exists = prev.find((m) => m.idMeal === meal.idMeal);
      if (exists) {
        return prev.filter((m) => m.idMeal !== meal.idMeal);
      } else {
        return [...prev, meal];
      }
    });
  };

  return (
    <FavContext.Provider value={{ favourites, toggleFav }}>
      {children}
    </FavContext.Provider>
  );
}

export const useFav = () => useContext(FavContext);
