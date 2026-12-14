import { Link } from "react-router-dom";

export default function Home() {
    return (
        <section className="hero">
            <h1>Welcome to ShopNest</h1>
            <p>Discover great products at great prices.</p>
            <Link to="/products" className="btn">
                Shop Now
            </Link>
        </section>
    );
}