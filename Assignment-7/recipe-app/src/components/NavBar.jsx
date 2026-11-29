// import React from 'react'
import { NavLink } from "react-router-dom";
function NavBar() {
  return (
    <div>
      {" "}
      <nav>
        <h2>Recipe Finder</h2>

        <div>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/recipes">Recipes</NavLink>
          <NavLink to="/favourites">Favourites</NavLink>
        </div>
      </nav>
    </div>
  );
}

export default NavBar;
