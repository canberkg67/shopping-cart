import ProductCard from "../components/ProductCard";

const products = [
    { id: 1, name: "Everyday T-shirt", category: "Clothing", price: "$24" },
    { id: 2, name: "Ceramic Mug", category: "Home & Living", price: "$18" },
    { id: 3, name: "Canvas Tote", category: "Accessories", price: "$28" },
    { id: 4, name: "Linen Shirt", category: "Clothing", price: "$42" },
    { id: 5, name: "Candle Holder", category: "Home & Living", price: "$32" },
    { id: 6, name: "Everyday Watch", category: "Accessories", price: "$68" },
];

export default function Shop() {
    return (
        <main className="shop">
            <header>
                <p>Explore the collection</p>
                <h1>Shop</h1>
                <p>
                    Thoughtful everyday pieces for your wardrobe, home, and
                    routine.
                </p>
            </header>

            <section aria-labelledby="shop-products-title">
                <h2 id="shop-products-title">All products</h2>

                <form role="search">
                    <label htmlFor="product-search">Search products</label>
                    <input
                        id="product-search"
                        name="search"
                        type="search"
                        placeholder="Search"
                    />

                    <label htmlFor="category-filter">Category</label>
                    <select id="category-filter" name="category" defaultValue="all">
                        <option value="all">All categories</option>
                        <option value="clothing">Clothing</option>
                        <option value="home">Home & Living</option>
                        <option value="accessories">Accessories</option>
                    </select>

                    <label htmlFor="sort-products">Sort by</label>
                    <select id="sort-products" name="sort" defaultValue="featured">
                        <option value="featured">Featured</option>
                        <option value="price-low">Price: Low to high</option>
                        <option value="price-high">Price: High to low</option>
                        <option value="name">Name</option>
                    </select>
                </form>

                <p>{products.length} products</p>

                <div className="product-grid">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            name={product.name}
                            category={product.category}
                            price={product.price}
                        />
                    ))}
                </div>
            </section>
        </main>
    )
}