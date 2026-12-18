# Shopify - Shopping Card Project

Shopify is a shopping app portfolio project that is built with React. It displays products from Fake Store API and supports browsing and filtering of products.

## Features

- Home page with a hero section and featured products
- Navbar that shows live cart quantity
- Shop page with product search, filtering and sorting
- Product cards with images, categories, names, prices and add-to-cart button
- Cart page with product listing, quantity controls and price

## Technologies

- React
- React Router
- Vite
- Fake Store API
- Vitest and React Testing Library
- ESLint

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Development server

```bash
npm run dev
```

### Production build

```bash
npm run build
```

## Testing

Run all tests:

```bash
npm test
```

Run a specific test file:

```bash
npm test -- Navbar.test.jsx
npm test -- ProductCard.test.jsx
npm test -- Cart.test.jsx
npm test -- Shop.test.jsx
```

## Project Structure

- `src/pages/` contains Home, Shop, and Cart page components
- `src/components/` contains shared Navbar and ProductCard components
- `src/context/CardContext.jsx` manages cart state and actions
- `src/hooks/useCart.js` provides access to cart context
- `src/services/products.js` fetches products from Fake Store API
