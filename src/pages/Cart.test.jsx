import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useEffect } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Cart from "./Cart";
import { CartProvider } from "../context/CardContext";
import useCart from "../hooks/useCart";

vi.mock("react-router", () => ({
    Link: ({ to, children, ...props }) => (
        <a href={to} {...props}>
            {children}
        </a>
    ),
}));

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

function SeedCart({ quantity = 1 }) {
    const { addToCart } = useCart();

    useEffect(() => {
        addToCart(product);
        for (let index = 1; index < quantity; index += 1) {
            addToCart(product);
        }
    // Seed is intentionally run once for test setup.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return null;
}

function renderCart({ quantity } = {}) {
    return render(
        <CartProvider>
            {quantity !== undefined && <SeedCart quantity={quantity} />}
            <Cart />
        </CartProvider>,
    );
}

describe("Cart", () => {
    it("shows the empty cart message when there are no items", () => {
        renderCart();

        expect(
            screen.getByRole("heading", { name: "Your cart is empty." }),
        ).toBeInTheDocument();
        expect(
            screen.getByRole("link", { name: "Continue Shopping" }),
        ).toHaveAttribute("href", "/shop");
    });

    it("lists added products", async () => {
        renderCart({ quantity: 1 });

        expect(
            await screen.findByRole("heading", { name: product.title }),
        ).toBeInTheDocument();
        expect(screen.getByText(product.category)).toBeInTheDocument();
        expect(screen.getAllByText("$49.99")).toHaveLength(2);
        expect(
            screen.getByRole("img", { name: product.title }),
        ).toHaveAttribute("src", product.image);
    });

    it("increase and decrease buttons update quantity", async () => {
        const user = userEvent.setup();
        renderCart({ quantity: 1 });

        await screen.findByRole("heading", { name: product.title });

        await user.click(
            screen.getByRole("button", {
                name: `Increase ${product.title} quantity`,
            }),
        );

        expect(
            screen.getByRole("button", {
                name: `Increase ${product.title} quantity`,
            }).parentElement,
        ).toHaveTextContent("2");

        await user.click(
            screen.getByRole("button", {
                name: `Decrease ${product.title} quantity`,
            }),
        );

        expect(
            screen.getByRole("button", {
                name: `Decrease ${product.title} quantity`,
            }).parentElement,
        ).toHaveTextContent("1");
    });

    it("calculates the cart total", async () => {
        renderCart({ quantity: 2 });

        await screen.findByRole("heading", { name: product.title });

        await waitFor(() =>
            expect(screen.getByText("$99.98")).toBeInTheDocument(),
        );
    });

    it("remove button removes the product", async () => {
        const user = userEvent.setup();
        renderCart({ quantity: 1 });

        await screen.findByRole("heading", { name: product.title });
        await user.click(screen.getByRole("button", { name: "Remove" }));

        expect(
            await screen.findByRole("heading", { name: "Your cart is empty." }),
        ).toBeInTheDocument();
    });
});