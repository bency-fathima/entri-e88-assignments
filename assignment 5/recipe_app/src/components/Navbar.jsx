import { NavLink } from "react-router-dom";

function Navbar() {
  const style = ({ isActive }) => ({
    color: isActive ? "red" : "black",
    fontWeight: isActive ? "bold" : "normal",
    marginRight: "20px",
    textDecoration: "none",
  });

  return (
    <nav style={{ padding: "15px", borderBottom: "1px solid #ccc" }}>
      <NavLink to="/" style={style}>Home</NavLink>
      <NavLink to="/recipes" style={style}>Recipes</NavLink>
      <NavLink to="/favourites" style={style}>Favourites</NavLink>
    </nav>
  );
}

export default Navbar;
