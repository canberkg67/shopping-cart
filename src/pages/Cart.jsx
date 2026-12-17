import { Link } from "react-router";
import "./Cart.css";

export default function Cart() {
    return (
        <main className="cart">
            <header className="cart-header">
                <p>Shopping cart</p>
                <h1>Your Cart</h1>
            </header>

            <section className="empty-cart" aria-labelledby="empty-cart-title">
                <h2 id="empty-cart-title">Your cart is empty.</h2>
                <p>
                    You haven&apos;t added any products yet.
                </p>
                <Link to="/shop">Continue Shopping</Link>
            </section>
        </main>
    )
}