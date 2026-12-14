import { Link } from "react-router-dom";
export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        <img src={product.image} alt={product.title} loading="lazy" />
      </Link>
      <div className="product-card-info">
        <span className="eyebrow">{product.category}</span>
        <Link to={`/products/${product.id}`} className="product-title">
          {product.title}
        </Link>
        <span className="product-price">${Number(product.price).toFixed(2)}</span>
      </div>
    </article>
  );
}
