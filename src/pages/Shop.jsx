import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/products";
import { useEffect, useState } from "react";
import "./Shop.css";

export default function Shop() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");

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
                    {!isLoading && !error && <p>{products.length} products</p>}
                </div>

                <form className="shop-controls" role="search">
                    <label htmlFor="product-search">
                        Search products
                        <input
                            id="product-search"
                            name="search"
                            type="search"
                            placeholder="Search"
                        />
                    </label>

                    <label htmlFor="category-filter">
                        Category
                        <select id="category-filter" name="category" defaultValue="all">
                            <option value="all">All categories</option>
                            <option value="clothing">Clothing</option>
                            <option value="home">Home & Living</option>
                            <option value="accessories">Accessories</option>
                        </select>
                    </label>

                    <label htmlFor="sort-products">
                        Sort by
                        <select id="sort-products" name="sort" defaultValue="featured">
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
                    <div className="product-grid">
                        {products.map((product) => (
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
                )}
            </section>
        </main>
    )
}