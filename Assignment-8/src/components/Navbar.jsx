import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { itemCount } = useCart();
  const navClass = ({ isActive }) => `nav-link${isActive ? " active" : ""}`;

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Simple Shop home">
          Simple Shop
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/" end className={navClass}>Home</NavLink>
          <NavLink to="/products" className={navClass}>Products</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>
        <Link to="/cart" className="cart-link" aria-label={`Cart, ${itemCount} items`}>
          <span>Cart</span>
          <span className="cart-count">{itemCount}</span>
        </Link>
      </div>
    </header>
  );
}
