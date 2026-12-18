import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import ProductCard from "./ProductCard";
import { CartProvider } from "../context/CardContext";
import useCart from "../hooks/useCart";

afterEach(() => {
    cleanup();
});

const product = {
    id: 1,
    title: "Test backpack",
    category: "men's clothing",
    price: 49.99,
    image: "https://example.com/backpack.jpg",
};

function CartState() {
    const { cartItems } = useCart();

    return (
        <output aria-label="cart state">
            {cartItems.map((item) => (
                <span key={item.product.id}>
                    {item.product.title}:{item.quantity}
                </span>
            ))}
        </output>
    );
}

function renderProductCard() {
    return render(
        <CartProvider>
            <ProductCard
                product={product}
                name={product.title}
                category={product.category}
                price={`$${product.price}`}
                image={product.image}
            />
            <CartState />
        </CartProvider>,
    );
}

describe("ProductCard", () => {
    it("renders the product image, category, name and price", () => {
        renderProductCard();

        expect(
            screen.getByRole("img", { name: product.title }),
        ).toHaveAttribute("src", product.image);
        expect(screen.getByText(product.category)).toBeInTheDocument();
        expect(
            screen.getByRole("heading", { name: product.title }),
        ).toBeInTheDocument();
        expect(screen.getByText(`$${product.price}`)).toBeInTheDocument();
    });

    it("adds the product to the cart when Add to cart is clicked", async () => {
        const user = userEvent.setup();
        renderProductCard();

        await user.click(
            screen.getByRole("button", {
                name: `Add ${product.title} to cart`,
            }),
        );

        expect(screen.getByLabelText("cart state")).toHaveTextContent(
            `${product.title}:1`,
        );
    });
});