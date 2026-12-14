import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProduct } from "../api.js";
import { useCart } from "../context/CartContext.jsx";
import Spinner from "../components/Spinner.jsx";

export default function ProductDetail() {
    const { id } = useParams();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setLoading(true);
        setError(null);
        fetchProduct(id)
            .then(setProduct)
            .catch(() => setError("Sorry, we couldn't load this product. Please try again later."))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <Spinner />;
    if (error || !product) {
        return <p className="message error">{error || "Product not found."}</p>;
    }

    return (
        <section className="detail">
            <Link to="/products" className="back-link">← Back to products</Link>
            <div className="detail-body">
                <img src={product.image} alt={product.title} />
                <div>
                    <h1>{product.title}</h1>
                    <p className="product-category">{product.category}</p>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                    <p>{product.description}</p>
                    <button className="btn" onClick={() => addToCart(product)}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </section>
    );
}