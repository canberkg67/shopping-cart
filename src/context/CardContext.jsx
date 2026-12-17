import { useState } from "react";
import { CartContext } from "./cartContext";

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    function addToCart(product) {
        setCartItems((currentItems) => {
            const existingItem = currentItems.find(
                (item) => item.product.id === product.id,
            );

            if (existingItem) {
                return currentItems.map((item) =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item,
                );
            }

            return [...currentItems, { product, quantity: 1 }];
        });
    }

    function removeFromCart(productId) {
        setCartItems((currentItems) =>
            currentItems.filter((item) => item.product.id !== productId),
        );
    }

    function increaseQuantity(productId) {
        setCartItems((currentItems) =>
            currentItems.map((item) =>
                item.product.id === productId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item,
            ),
        );
    }

    function decreaseQuantity(productId) {
        setCartItems((currentItems) =>
            currentItems
                .map((item) =>
                    item.product.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item,
                )
                .filter((item) => item.quantity > 0),
        );
    }

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0,
    );

    const cartTotal = cartItems.reduce((total, item) => {
        const price = Number(item.product.price);
        const validPrice = Number.isFinite(price) ? price : 0;

        return total + validPrice * item.quantity;
    }, 0);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                cartCount,
                cartTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}