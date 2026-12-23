# ShopSphere Phase 3 – AI Shopping Assistant

## Added
- Floating Sphere Assistant launcher and responsive chat panel, available across the site.
- Catalogue-aware demo recommendations using the existing `src/data/products.js` dataset.
- Natural-language style filtering for category, product keywords, price ceilings, and top-rated requests.
- Product recommendation cards with Quick View and Add to Bag actions.
- Starter prompts, chat reset, typing feedback, empty-result fallback, and accessible labels.
- No API key or third-party AI service is required in demo mode.

## Files
- Added `src/components/ShoppingAssistant.jsx`.
- Updated `src/App.jsx` to mount the assistant in the shared layout.
- Updated `src/styles.css` with responsive assistant styles and reduced-motion support.

## Demo prompts to test
- `Show me products under ₹2,500`
- `Recommend top-rated products`
- `I need something for my home`
- `Show me fashion under 3000`
- `Find headphones`

## Important architecture note
This is a deterministic, catalogue-aware demo assistant, not a live LLM integration. It does not send customer messages to an external service. For production AI, call a Spring Boot endpoint from the frontend; keep provider credentials on the backend, validate product IDs against the database, and never expose an AI API key in React/Vite environment variables shipped to the browser.

## Optional API mode
Copy `.env.example` to `.env` and set `VITE_AI_ASSISTANT_ENDPOINT` to your Spring Boot endpoint. The frontend sends `{ "message": "..." }` and expects `{ "reply": "...", "recommendedProductIds": [1, 4] }`. The frontend maps returned IDs to the local catalogue. If the API is unavailable, it falls back to local demo recommendations. Do not put provider API keys in this file; keep them in Spring Boot server-side configuration.
