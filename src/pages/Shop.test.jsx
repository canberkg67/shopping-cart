import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import Shop from "./Shop";
import { CartProvider } from "../context/CardContext";

vi.mock("../services/products", () => ({
    getProducts: vi.fn(),
}));

import { getProducts } from "../services/products";

afterEach(() => {
    cleanup();
});

const products = [
    {
        id: 1,
        title: "Classic Backpack",
        category: "men's clothing",
        price: 49,
        image: "https://example.com/backpack.jpg",
    },
    {
        id: 2,
        title: "Silver Ring",
        category: "jewelery",
        price: 25,
        image: "https://example.com/ring.jpg",
    },
    {
        id: 3,
        title: "Portable Speaker",
        category: "electronics",
        price: 79,
        image: "https://example.com/speaker.jpg",
    },
];

function renderShop() {
    getProducts.mockResolvedValue(products);

    return render(
        <CartProvider>
            <Shop />
        </CartProvider>,
    );
}

describe("Shop filters", () => {
    it("loads and renders all products", async () => {
        renderShop();

        expect(await screen.findByText("Classic Backpack")).toBeInTheDocument();
        expect(screen.getByText("Silver Ring")).toBeInTheDocument();
        expect(screen.getByText("Portable Speaker")).toBeInTheDocument();
        expect(screen.getByText("3 products")).toBeInTheDocument();
    });

    it("filters products by search", async () => {
        const user = userEvent.setup();
        renderShop();

        await screen.findByText("Classic Backpack");
        await user.type(
            screen.getByRole("searchbox", { name: "Search products" }),
            "speaker",
        );

        expect(screen.queryByText("Classic Backpack")).not.toBeInTheDocument();
        expect(screen.queryByText("Silver Ring")).not.toBeInTheDocument();
        expect(screen.getByText("Portable Speaker")).toBeInTheDocument();
        expect(screen.getByText("1 products")).toBeInTheDocument();
    });

    it("filters products by category", async () => {
        const user = userEvent.setup();
        renderShop();

        await screen.findByText("Classic Backpack");
        await user.selectOptions(
            screen.getByRole("combobox", { name: "Category" }),
            "electronics",
        );

        expect(screen.queryByText("Classic Backpack")).not.toBeInTheDocument();
        expect(screen.queryByText("Silver Ring")).not.toBeInTheDocument();
        expect(screen.getByText("Portable Speaker")).toBeInTheDocument();
        expect(screen.getByText("1 products")).toBeInTheDocument();
    });

    it("sorts products by price", async () => {
        const user = userEvent.setup();
        renderShop();

        await screen.findByText("Classic Backpack");
        await user.selectOptions(
            screen.getByRole("combobox", { name: "Sort by" }),
            "price-low",
        );

        const grid = document.querySelector(".product-grid");
        const cards = within(grid).getAllByRole("heading");

        expect(cards.map((card) => card.textContent)).toEqual([
            "Silver Ring",
            "Classic Backpack",
            "Portable Speaker",
        ]);
    });

    it("shows a message when filters have no matches", async () => {
        const user = userEvent.setup();
        renderShop();

        await screen.findByText("Classic Backpack");
        await user.type(
            screen.getByRole("searchbox", { name: "Search products" }),
            "not-a-product",
        );

        expect(
            screen.getByText("No products match your filters."),
        ).toBeInTheDocument();
    });
});