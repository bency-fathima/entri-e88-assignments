import { NavLink } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

export default function Navbar() {
  const { favourites } = useFavourites();
  const linkClass = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");

  return (
    <nav className="navbar">
      <span className="brand">🍳 Recipe Finder</span>
      <div className="nav-links">
        <NavLink to="/" end className={linkClass}>Home</NavLink>
        <NavLink to="/recipes" className={linkClass}>Recipes</NavLink>
        <NavLink to="/favourites" className={linkClass}>
          Favourites ({favourites.length})
        </NavLink>
      </div>
    </nav>
  );
}
