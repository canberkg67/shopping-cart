import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/products";
import { useEffect, useState } from "react";
import "./Shop.css";

export default function Shop() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [category, setCategory] = useState("all");
    const [sortBy, setSortBy] = useState("featured");

    useEffect(() => {
        let ignore = false;

        getProducts()
            .then((data) => {
                if (!ignore) {
                    setProducts(data);
                    setIsLoading(false);
                }
            })
            .catch((requestError) => {
                if (!ignore) {
                    setError(requestError.message);
                    setIsLoading(false);
                }
            });

        return () => {
            ignore = true;
        };
    }, []);

    const normalizedSearch = searchQuery.toLowerCase();
    const filteredProducts = products
        .filter((product) =>
            `${product.title} ${product.category}`
                .toLowerCase()
                .includes(normalizedSearch),
        )
        .filter((product) => {
            if (category === "all") return true;

            if (category === "clothing") {
                return product.category.includes("clothing");
            }

            if (category === "accessories") {
                return product.category === "jewelery";
            }

            return product.category === category;
        })
        .sort((a, b) => {
            if (sortBy === "price-low") return a.price - b.price;
            if (sortBy === "price-high") return b.price - a.price;
            if (sortBy === "name") return a.title.localeCompare(b.title);
            return a.id - b.id;
        });

    return (
        <main className="shop">
            <header className="shop-header">
                <p>Explore the collection</p>
                <h1>Shop</h1>
                <p>
                    Thoughtful everyday pieces for your wardrobe, home, and
                    routine.
                </p>
            </header>

            <section className="shop-content" aria-labelledby="shop-products-title">
                <div className="shop-heading">
                    <h2 id="shop-products-title">All products</h2>
                    {!isLoading && !error && (
                        <p>{filteredProducts.length} products</p>
                    )}
                </div>

                <form
                    className="shop-controls"
                    role="search"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <label htmlFor="product-search">
                        Search products
                        <input
                            id="product-search"
                            name="search"
                            type="search"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                        />
                    </label>

                    <label htmlFor="category-filter">
                        Category
                        <select
                            id="category-filter"
                            name="category"
                            value={category}
                            onChange={(event) => setCategory(event.target.value)}
                        >
                            <option value="all">All categories</option>
                            <option value="clothing">Clothing</option>
                            <option value="accessories">Accessories</option>
                            <option value="electronics">Electronics</option>
                        </select>
                    </label>

                    <label htmlFor="sort-products">
                        Sort by
                        <select
                            id="sort-products"
                            name="sort"
                            value={sortBy}
                            onChange={(event) => setSortBy(event.target.value)}
                        >
                            <option value="featured">Featured</option>
                            <option value="price-low">Price: Low to high</option>
                            <option value="price-high">Price: High to low</option>
                            <option value="name">Name</option>
                        </select>
                    </label>
                </form>

                {isLoading && <p>Loading products...</p>}
                {error && <p role="alert">{error}</p>}
                {!isLoading && !error && (
                    filteredProducts.length > 0 ? (
                        <div className="product-grid">
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    name={product.title}
                                    category={product.category}
                                    price={`$${product.price}`}
                                    image={product.image}
                                />
                            ))}
                        </div>
                    ) : (
                        <p>No products match your filters.</p>
                    )
                )}
            </section>
        </main>
    )
}