import { useState } from "react";
import CategoryFilter from "../components/CategoryFilter";
import ProductGrid from "../components/ProductGrid";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { useProducts } from "../hooks/useProducts";

export default function Products() {
  const { products, loading, error } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = [...new Set(products.map((product) => product.category))];
  let filteredProducts = products;

  if (selectedCategory !== "all") {
    filteredProducts = products.filter(
      (product) => product.category === selectedCategory
    );
  }

  return (
    <section className="section page-section">
      <div className="page-intro">
        <span className="eyebrow">Our Store</span>
        <h1>Products</h1>
        <p>Choose a category or view all products.</p>
      </div>
      {loading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && (
        <>
          <div className="catalog-toolbar">
            <span className="muted">{filteredProducts.length} products</span>
            <CategoryFilter categories={categories} selected={selectedCategory} onChange={setSelectedCategory} />
          </div>
          <ProductGrid products={filteredProducts} />
        </>
      )}
    </section>
  );
}
