import { Link } from "react-router";
import useCart from "../hooks/useCart";
import "./Cart.css";

export default function Cart() {
    const {
        cartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        cartTotal,
    } = useCart();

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
                                <div className="cart-item-actions">
                                    <div className="quantity-controls">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                decreaseQuantity(item.product.id)
                                            }
                                            aria-label={`Decrease ${item.product.title} quantity`}
                                        >
                                            -
                                        </button>
                                        <span aria-live="polite">
                                            {item.quantity}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                increaseQuantity(item.product.id)
                                            }
                                            aria-label={`Increase ${item.product.title} quantity`}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        className="remove-item"
                                        type="button"
                                        onClick={() =>
                                            removeFromCart(item.product.id)
                                        }
                                    >
                                        Remove
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="cart-summary">
                        <p>Total</p>
                        <p>${cartTotal.toFixed(2)}</p>
                    </div>
                </section>
            )}
        </main>
    )
}