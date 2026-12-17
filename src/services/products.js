const PRODUCTS_API_URL = "https://fakestoreapi.com/products";

export async function getProducts() {
    const response = await fetch(PRODUCTS_API_URL);

    if (!response.ok) {
        throw new Error(`Failed to fetch products (${response.status})`);
    }

    return response.json();
}

export async function getProduct(id) {
    const response = await fetch(`${PRODUCTS_API_URL}/${id}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch product (${response.status})`);
    }

    return response.json();
}