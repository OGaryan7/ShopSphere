import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { products as localProducts } from '../data/products';
import { normalizeDummyProduct } from '../data/normalizeDummyProduct';

const ShopContext = createContext(null);
const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export function ShopProvider({ children }) {
  const [catalogProducts, setCatalogProducts] = useState(localProducts);
  const [isProductsLoading, setIsProductsLoading] = useState(true);
  const [productsError, setProductsError] = useState('');
  const [cart, setCart] = useState(() => readStorage('shopsphere-cart', []));
  const [wishlist, setWishlist] = useState(() => readStorage('shopsphere-wishlist', []));
  const [compareList, setCompareList] = useState(() => readStorage('shopsphere-compare', []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => readStorage('shopsphere-recently-viewed', []));
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [appliedCoupon, setAppliedCoupon] = useState(() => readStorage('shopsphere-coupon', null));
  const [toast, setToast] = useState(null);
  const [reviews, setReviews] = useState(() => readStorage('shopsphere-reviews', {}));
  const toastTimer = useRef(null);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.qty, 0);

  useEffect(() => {
    const controller = new AbortController();
    const loadCatalogue = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=0', { signal: controller.signal });
        if (!response.ok) throw new Error(`Catalogue request failed (${response.status})`);
        const payload = await response.json();
        if (!Array.isArray(payload.products) || payload.products.length === 0) {
          throw new Error('The product catalogue was empty.');
        }
        setCatalogProducts(payload.products.map(normalizeDummyProduct));
        setProductsError('');
      } catch (error) {
        if (error.name !== 'AbortError') {
          setProductsError('Could not load DummyJSON products. Showing the built-in ShopSphere sample products instead.');
        }
      } finally {
        if (!controller.signal.aborted) setIsProductsLoading(false);
      }
    };
    loadCatalogue();
    return () => controller.abort();
  }, []);

  useEffect(() => localStorage.setItem('shopsphere-cart', JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem('shopsphere-wishlist', JSON.stringify(wishlist)), [wishlist]);
  useEffect(() => localStorage.setItem('shopsphere-compare', JSON.stringify(compareList)), [compareList]);
  useEffect(() => localStorage.setItem('shopsphere-recently-viewed', JSON.stringify(recentlyViewed)), [recentlyViewed]);
  useEffect(() => localStorage.setItem('shopsphere-coupon', JSON.stringify(appliedCoupon)), [appliedCoupon]);
  useEffect(() => localStorage.setItem('shopsphere-reviews', JSON.stringify(reviews)), [reviews]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  };
  useEffect(() => {
    if (appliedCoupon && cartTotal < appliedCoupon.min) {
      setAppliedCoupon(null);
      showToast('Coupon removed because your cart no longer meets its minimum value.', 'info');
    }
  }, [cartTotal, appliedCoupon]);
  const addToCart = (product) => {
    setCart(old => {
    const found = old.find(item => item.id === product.id);
    return found
      ? old.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      : [...old, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to your bag`);
  };
  const updateQty = (id, qty) => setCart(old => qty < 1
    ? old.filter(item => item.id !== id)
    : old.map(item => item.id === id ? { ...item, qty } : item));
  const toggleWishlist = (product) => {
    const exists = wishlist.some(item => item.id === product.id);
    setWishlist(old => exists ? old.filter(item => item.id !== product.id) : [...old, product]);
    showToast(exists ? 'Removed from wishlist' : 'Saved to your wishlist', exists ? 'info' : 'success');
  };

  const toggleCompare = (product) => {
    const exists = compareList.some(item => item.id === product.id);
    if (exists) {
      setCompareList(old => old.filter(item => item.id !== product.id));
      return { added: false, reason: 'removed' };
    }
    if (compareList.length >= 3) return { added: false, reason: 'limit' };
    setCompareList(old => [...old, product]);
    return { added: true, reason: 'added' };
  };
  const removeFromCompare = (id) => setCompareList(old => old.filter(item => item.id !== id));
  const clearCompare = () => setCompareList([]);
  const addReview = (productId, review) => {
    setReviews(old => ({ ...old, [productId]: [review, ...(old[productId] || [])] }));
    showToast('Thanks! Your review has been added.');
  };
  const applyCoupon = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    const coupons = {
      WELCOME10: { label: '10% off', type: 'percent', value: 10, max: 500, min: 999 },
      SPHERE15: { label: '15% off', type: 'percent', value: 15, max: 750, min: 2499 },
      FREESHIP: { label: 'Free delivery', type: 'shipping', value: 0, min: 0 }
    };
    const coupon = coupons[code];
    if (!coupon) { showToast('Invalid coupon code. Try one of the available codes.', 'error'); return false; }
    if (cartTotal < coupon.min) { showToast(`Add items worth ₹${(coupon.min - cartTotal).toLocaleString('en-IN')} more to use ${code}.`, 'error'); return false; }
    setAppliedCoupon({ code, ...coupon });
    showToast(`${code} applied successfully!`);
    return true;
  };
  const removeCoupon = () => { setAppliedCoupon(null); showToast('Coupon removed', 'info'); };
  const discountAmount = appliedCoupon?.type === 'percent' ? Math.min(Math.round(cartTotal * appliedCoupon.value / 100), appliedCoupon.max) : 0;
  const trackRecentlyViewed = (product) => setRecentlyViewed(old => [
    product,
    ...old.filter(item => item.id !== product.id)
  ].slice(0, 10));

  const value = useMemo(() => ({
    catalogProducts, isProductsLoading, productsError,
    cart, wishlist, compareList, recentlyViewed, quickViewProduct, appliedCoupon, discountAmount, toast, reviews,
    setQuickViewProduct, addToCart, updateQty, toggleWishlist,
    toggleCompare, removeFromCompare, clearCompare, trackRecentlyViewed, showToast, addReview, applyCoupon, removeCoupon,
    cartCount: cart.reduce((total, item) => total + item.qty, 0),
    cartTotal,
    finalTotal: Math.max(0, cartTotal - discountAmount)
  }), [catalogProducts, isProductsLoading, productsError, cart, wishlist, compareList, recentlyViewed, quickViewProduct, appliedCoupon, discountAmount, toast, reviews, cartTotal]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
export const useShop = () => useContext(ShopContext);
