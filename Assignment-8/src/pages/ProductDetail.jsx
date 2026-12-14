import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    setProduct(null);

    async function loadProduct() {
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setError("Could not find this product.");
      }

      setLoading(false);
    }

    loadProduct();
  }, [id]);

  if (loading) return <section className="section page-section"><Loading /></section>;
  if (error) return <section className="section page-section"><ErrorMessage message={error} /><Link to="/products" className="text-link"><ArrowLeft size={16} /> Back to products</Link></section>;
  if (!product) return null;

  return (
    <section className="section detail-section">
      <Link to="/products" className="back-link"><ArrowLeft size={16} /> Back to products</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.title} /></div>
        <div className="detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.title}</h1>
          <div className="detail-price">${Number(product.price).toFixed(2)}</div>
          <p className="detail-description">{product.description}</p>
          <button type="button" className="button button-dark add-button" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </section>
  );
}
