import { Link } from "react-router";
import { useEffect, useState } from "react";
import { getProducts } from "../services/products";
import "./Home.css";

const categories = ["Clothing", "Home & Living", "Accessories"];

export default function Home() {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [featuredError, setFeaturedError] = useState("");

    useEffect(() => {
        let ignore = false;

        getProducts()
            .then((products) => {
                if (!ignore) setFeaturedProducts(products.slice(0, 3));
            })
            .catch((requestError) => {
                if (!ignore) setFeaturedError(requestError.message);
            });

        return () => {
            ignore = true;
        };
    }, []);

    return (
        <main className="home">
            <section className="hero" aria-labelledby="hero-title">
                <p>Thoughtfully chosen for everyday life</p>
                <h1 id="hero-title">Everyday essentials, made a little better.</h1>
                <p>
                    Discover considered pieces for your wardrobe, home, and
                    everyday routine.
                </p>
                <Link to="/shop">Explore the collection</Link>
            </section>

            <section className="categories" aria-labelledby="categories-title">
                <h2 id="categories-title">Shop by category</h2>
                <ul>
                    {categories.map((category) => (
                        <li key={category}>
                            <Link to="/shop">{category}</Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="featured" aria-labelledby="featured-title">
                <h2 id="featured-title">Featured products</h2>
                {featuredError && <p role="alert">{featuredError}</p>}
                {!featuredError && featuredProducts.length === 0 && (
                    <p>Loading featured products...</p>
                )}
                {featuredProducts.length > 0 && (
                    <ul>
                        {featuredProducts.map((product) => (
                            <li key={product.id}>
                                <article>
                                    <div className="featured-image">
                                        <img src={product.image} alt={product.title} />
                                    </div>
                                    <p>{product.category}</p>
                                    <h3>{product.title}</h3>
                                    <p>${product.price}</p>
                                    <Link
                                        to="/shop"
                                        aria-label={`View ${product.title}`}
                                    >
                                        View product
                                    </Link>
                                </article>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <section className="promise" aria-labelledby="promise-title">
                <h2 id="promise-title">A simpler way to shop.</h2>
                <div className="promise-content">
                    <p>
                        Thoughtful finds, an easy checkout, and a shopping
                        experience designed around you.
                    </p>
                    <Link to="/shop">Browse all products</Link>
                </div>
            </section>
        </main>
    )
}