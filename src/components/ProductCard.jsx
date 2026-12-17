import "./productCard.css";

export default function ProductCard({ name, category, price, image }) {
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
            <button type="button" aria-label={`Add ${name} to cart`}>
                Add to cart
            </button>
        </article>
    )
}