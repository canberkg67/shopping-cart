import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import Navbar from "./Navbar";
import { CartProvider } from "../context/CardContext";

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

function renderNavbar() {
    return render(
        <CartProvider>
            <Navbar />
        </CartProvider>,
    );
}

describe("Navbar", () => {
    it("renders navigation links with the routes used by the app", () => {
        renderNavbar();

        expect(screen.getByRole("link", { name: "Shopping Cart" })).toHaveAttribute(
            "href",
            "/",
        );
        expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
            "href",
            "/",
        );
        expect(screen.getByRole("link", { name: "Shop" })).toHaveAttribute(
            "href",
            "/shop",
        );
        expect(screen.getByRole("link", { name: /^Cart/i })).toHaveAttribute(
            "href",
            "/cart",
        );
    });
});
