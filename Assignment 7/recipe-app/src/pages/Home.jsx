import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <h1>Find your next meal</h1>
      <p className="muted">Search thousands of recipes and save your favourites.</p>
      <Link to="/recipes" className="btn">Browse Recipes</Link>
    </section>
  );
}
