import { Link } from "react-router";
import useCart from "../hooks/useCart";
import "./Cart.css";

export default function Cart() {
    const { cartItems } = useCart();

    return (
        <main className="cart">
            <header className="cart-header">
                <p>Shopping cart</p>
                <h1>Your Cart</h1>
            </header>

            {cartItems.length === 0 ? (
                <section className="empty-cart" aria-labelledby="empty-cart-title">
                    <h2 id="empty-cart-title">Your cart is empty.</h2>
                    <p>
                        You haven&apos;t added any products yet.
                    </p>
                    <Link to="/shop">Continue Shopping</Link>
                </section>
            ) : (
                <section className="cart-content" aria-label="Cart items">
                    <div className="cart-items">
                        {cartItems.map((item) => (
                            <article className="cart-item" key={item.product.id}>
                                <img
                                    src={item.product.image}
                                    alt={item.product.title}
                                />
                                <div className="cart-item-details">
                                    <p>{item.product.category}</p>
                                    <h2>{item.product.title}</h2>
                                    <p>${item.product.price}</p>
                                </div>
                                <p className="cart-item-quantity">
                                    Quantity: {item.quantity}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>
            )}
        </main>
    )
}