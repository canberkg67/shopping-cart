import { useState } from "react";
import { CartContext } from "./cartContext";

export function CartProvider({ children }) {
    const [cartItems] = useState([]);

    return (
        <CartContext.Provider value={{ cartItems }}>
            {children}
        </CartContext.Provider>
    );
}