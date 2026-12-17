import { Link } from "react-router";
import "./Home.css";

const categories = ["Clothing", "Home & Living", "Accessories"];

const featuredProducts = [
    { name: "Everyday T-shirt", category: "Clothing", price: "$24" },
    { name: "Ceramic Mug", category: "Home & Living", price: "$18" },
    { name: "Canvas Tote", category: "Accessories", price: "$28" },
];

export default function Home() {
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
                <ul>
                    {featuredProducts.map((product) => (
                        <li key={product.name}>
                            <article>
                                <p>{product.category}</p>
                                <h3>{product.name}</h3>
                                <p>{product.price}</p>
                                <Link
                                    to="/shop"
                                    aria-label={`View ${product.name}`}
                                >
                                    View product
                                </Link>
                            </article>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="promise" aria-labelledby="promise-title">
                <h2 id="promise-title">A simpler way to shop.</h2>
                <p>
                    Thoughtful finds, an easy checkout, and a shopping
                    experience designed around you.
                </p>
                <Link to="/shop">Browse all products</Link>
            </section>
        </main>
    )
}