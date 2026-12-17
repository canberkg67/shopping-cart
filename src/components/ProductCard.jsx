import "./productCard.css";

export default function ProductCard({ name, category, price }) {
    return (
        <article className="product-card">
            <div
                className="product-image-placeholder"
                role="img"
                aria-label={`${name} product image`}
            >
                Product image
            </div>
            <p>{category}</p>
            <h2>{name}</h2>
            <p>{price}</p>
            <button type="button" aria-label={`Add ${name} to cart`}>
                Add to cart
            </button>
        </article>
    )
}