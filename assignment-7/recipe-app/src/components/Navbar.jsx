import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
    const { pathname } = useLocation();

    const getLinkClass = (path) =>
        pathname === path ? "nav-link active" : "nav-link";

    return (
        <nav className="navbar">
            <Link to="/" className={getLinkClass("/")}>
                Home
            </Link>
            <Link to="/recipes" className={getLinkClass("/recipes")}>
                Recipes
            </Link>
            <Link to="/favourites" className={getLinkClass("/favourites")}>
                Favourites
            </Link>
        </nav>
    );
};

export default Navbar;