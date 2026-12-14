import { useCart } from "../context/CartContext.jsx";

export default function CartItem({ item }) {
    const { updateQuantity, removeFromCart } = useCart();

    return (
        <div className="cart-item">
            <img src={item.image} alt={item.title} />
            <div className="cart-item-info">
                <h3>{item.title}</h3>
                <p>${item.price.toFixed(2)}</p>
            </div>
            <div className="quantity-controls">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>–</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <p className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</p>
            <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                Remove
            </button>
        </div>
    );
}