import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import CartItem from "../components/CartItem.jsx";

const TAX_RATE = 0.1; // 10% estimated tax

export default function Cart() {
    const { cartItems } = useCart();

    if (cartItems.length === 0) {
        return (
            <section>
                <h1>Your Cart</h1>
                <p className="message">Your cart is empty.</p>
                <Link to="/products" className="btn">Browse Products</Link>
            </section>
        );
    }

    const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;

    return (
        <section>
            <h1>Your Cart</h1>
            {cartItems.map((item) => (
                <CartItem key={item.id} item={item} />
            ))}
            <div className="summary">
                <p><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></p>
                <p><span>Tax estimate (10%)</span><span>${tax.toFixed(2)}</span></p>
                <p className="summary-total"><span>Total</span><span>${total.toFixed(2)}</span></p>
            </div>
        </section>
    );
}