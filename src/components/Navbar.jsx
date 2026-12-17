import { Link } from "react-router";
import useCart from "../hooks/useCart";
import "./Navbar.css";

export default function Navbar() {
    const { cartCount } = useCart();

    return (
        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>
            <Link className="cart-link" to="/cart">
                Cart
                <span className="cart-count" aria-label={`${cartCount} items in cart`}>
                    {cartCount}
                </span>
            </Link>
        </nav>
    )
}