# ShopSphere – DummyJSON catalogue update

## What changed
- Loads the complete DummyJSON sample product catalogue with `GET https://dummyjson.com/products?limit=0` on app startup.
- Maps the API products into ShopSphere's existing product card/detail shape.
- Uses unique IDs (`dummy-<id>`) so API IDs do not collide with the original local products.
- Groups API categories into the existing Electronics, Fashion, Home & Living, and Accessories filters.
- Updates Home, Shop, Product Details, the shopping assistant recommendations, and the Admin inventory preview to use the same shared catalogue.
- Keeps the original 8 local products visible while the request loads and as a fallback if the API is unavailable.
- Adds a small notice that DummyJSON prices are sample values scaled for the INR demo UI (multiplier 85), not live market prices.

## Run
```bash
npm install
npm run dev
```

Open `/products` to see the expanded catalogue. The DummyJSON endpoint currently documents 194 sample products and supports `limit=0` to return all products.
