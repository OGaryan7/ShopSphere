# ShopSphere Frontend

Responsive React + Vite e-commerce storefront and demo admin dashboard.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (normally http://localhost:5173).

## Pages
- `/` Home
- `/products` Product listing, search, category filters and sorting
- `/product/:id` Product details
- `/cart` Shopping cart
- `/wishlist` Wishlist
- `/login` Login UI
- `/register` Registration UI
- `/checkout` Checkout UI demo
- `/admin` Admin dashboard UI demo

## Current status
This is a frontend prototype using sample product data and local React state. Login/register, checkout, admin operations and AI assistant are UI demonstrations only. JWT authentication, Spring Boot REST APIs, MySQL persistence, payment gateway and AI service need to be connected in subsequent development steps.

Product images are loaded from Unsplash URLs. Replace them with your own licensed assets before production.

## Expanded product catalogue
The shop loads the full DummyJSON sample catalogue from `https://dummyjson.com/products?limit=0` when the app starts. The current API documentation lists 194 sample products. If the request fails, the original 8 ShopSphere sample products remain available as a fallback. DummyJSON prices are scaled for the INR demo interface; these are sample prices, not live market prices.

See `DUMMYJSON-CATALOG-UPDATE.md` for details about category mapping, unique IDs, and fallback behaviour.
