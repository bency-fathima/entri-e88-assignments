import { Minus, Plus, Trash2 } from "lucide-react";

export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <article className="cart-item">
      <div className="cart-item-image">
        <img src={item.image} alt={item.title} />
      </div>
      <div className="cart-item-main">
        <span className="eyebrow">{item.category}</span>
        <h3>{item.title}</h3>
        <span className="cart-item-price">${Number(item.price).toFixed(2)}</span>
        <div className="quantity-control" aria-label={`Quantity for ${item.title}`}>
          <button type="button" onClick={() => onQuantityChange(item.quantity - 1)} aria-label="Decrease quantity">
            <Minus size={14} />
          </button>
          <span>{item.quantity}</span>
          <button type="button" onClick={() => onQuantityChange(item.quantity + 1)} aria-label="Increase quantity">
            <Plus size={14} />
          </button>
        </div>
      </div>
      <div className="cart-item-end">
        <strong>${(item.price * item.quantity).toFixed(2)}</strong>
        <button type="button" className="remove-button" onClick={onRemove} aria-label={`Remove ${item.title}`}>
          <Trash2 size={17} />
          <span>Remove</span>
        </button>
      </div>
    </article>
  );
}
