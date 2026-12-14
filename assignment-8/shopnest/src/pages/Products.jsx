import { useEffect, useState } from "react";
import { fetchProducts } from "../api.js";
import ProductGrid from "../components/ProductGrid.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import Spinner from "../components/Spinner.jsx";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [category, setCategory] = useState("all");

    useEffect(() => {
        fetchProducts()
            .then(setProducts)
            .catch(() => setError("Sorry, we couldn't load the products. Please try again later."))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <Spinner />;
    if (error) return <p className="message error">{error}</p>;

    const categories = [...new Set(products.map((p) => p.category))];
    const visible =
        category === "all" ? products : products.filter((p) => p.category === category);

    return (
        <section>
            <h1>Products</h1>
            <CategoryFilter
                categories={categories}
                selected={category}
                onSelect={setCategory}
            />
            <ProductGrid products={visible} />
        </section>
    );
}