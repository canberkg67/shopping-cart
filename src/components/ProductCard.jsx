import "./productCard.css";
import useCart from "../hooks/useCart";

export default function ProductCard({ product, name, category, price, image }) {
    const { addToCart } = useCart();

    return (
        <article className="product-card">
            <div className="product-image-placeholder">
                {image ? (
                    <img src={image} alt={name} />
                ) : (
                    <span>Product image</span>
                )}
            </div>
            <p>{category}</p>
            <h2>{name}</h2>
            <p>{price}</p>
            <button
                type="button"
                aria-label={`Add ${name} to cart`}
                onClick={() => addToCart(product)}
            >
                Add to cart
            </button>
        </article>
    )
}