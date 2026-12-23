# ShopSphere Phase 2

## Added
- Product review form with 1–5 star rating, name, comment and browser persistence (`shopsphere-reviews`).
- Product rating summary updates with submitted reviews.
- Demo coupons: `WELCOME10` (10% off, minimum ₹999, max discount ₹500), `SPHERE15` (15% off, minimum ₹2,499, max discount ₹750), and `FREESHIP` (free delivery).
- Coupon validation, removal, discount line and recalculated totals in cart and checkout.
- Global toast feedback for cart, wishlist, coupon and review actions.

## Notes
- This phase uses localStorage and is frontend-only. Coupon validation, reviews and totals must be validated again by Spring Boot before production checkout.
- Test using the manual checklist in the chat.
