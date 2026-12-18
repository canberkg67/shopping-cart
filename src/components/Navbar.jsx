import { Link } from "react-router";
import useCart from "../hooks/useCart";
import tiendaLogo from "../assets/tienda1.svg";
import "./Navbar.css";

export default function Navbar() {
    const { cartCount } = useCart();

    return (
        <nav className="navbar">
            <Link className="logo" to="/">
                <img src={tiendaLogo} alt="" />
                <h1>Shopping Cart</h1>
            </Link>
            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/shop">Shop</Link>
                <Link className="cart-link" to="/cart">
                    Cart
                    <span className="cart-count" aria-label={`${cartCount} items in cart`}>
                        {cartCount}
                    </span>
                </Link>
            </div>
        </nav>
    )
}