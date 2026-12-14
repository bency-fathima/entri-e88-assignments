import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";

const TAX_RATE = 0.08;

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  if (!items.length) {
    return (
      <section className="section empty-cart">
        <span className="eyebrow">YOUR CART</span>
        <h1>Your cart is empty</h1>
        <p>Add some products before checking out.</p>
        <Link to="/products" className="button button-dark">View Products</Link>
      </section>
    );
  }

  return (
    <section className="section page-section cart-section">
      <div className="page-intro">
        <span className="eyebrow">YOUR CART</span>
        <h1>Your cart.</h1>
        <p>{items.reduce((sum, item) => sum + item.quantity, 0)} items selected with care.</p>
      </div>
      <div className="cart-layout">
        <div className="cart-list">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onQuantityChange={(quantity) => updateQuantity(item.id, quantity)}
              onRemove={() => removeFromCart(item.id)}
            />
          ))}
        </div>
        <aside className="order-summary">
          <span className="eyebrow">ORDER SUMMARY</span>
          <h2>Order Summary</h2>
          <div className="summary-line"><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></div>
          <div className="summary-line"><span>Estimated tax (8%)</span><strong>${tax.toFixed(2)}</strong></div>
          <div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
          <p className="summary-note">Tax is an estimate and may vary based on your location.</p>
          <button type="button" className="button button-dark checkout-button" onClick={() => window.alert("Checkout is only a demo.")}>
            Checkout
          </button>
          <Link to="/products" className="continue-link">Continue shopping</Link>
        </aside>
      </div>
    </section>
  );
}
