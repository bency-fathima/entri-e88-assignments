import { Link } from "react-router-dom";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useProducts } from "../hooks/useProducts";

export default function Home() {
  const { products, loading, error } = useProducts();
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="hero-kicker">
            Welcome
          </span>
          <h1>
            Welcome to Simple Shop
          </h1>
          <p>
            Browse products and add items to your cart.
          </p>
          <Link to="/products" className="button button-dark">
            View Products
          </Link>
        </div>
        <div className="hero-art">
          {products.length > 0 && (
            <img
              src={products[0].image}
              alt={products[0].title}
              className="hero-product-image"
            />
          )}
        </div>
      </section>
      <section className="section home-featured">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Featured</span>
            <h2>Popular Products</h2>
          </div>
          <Link to="/products" className="text-link">
            View all products
          </Link>
        </div>
        {loading && <Loading />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && <ProductGrid products={products.slice(0, 4)} />}
      </section>
    </>
  );
}
