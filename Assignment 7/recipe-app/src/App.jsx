import { Routes, Route } from "react-router-dom";
import { FavouritesProvider } from "./context/FavouritesContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Favourites from "./pages/Favourites";

export default function App() {
  return (
    <FavouritesProvider>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
      </main>
    </FavouritesProvider>
  );
}
