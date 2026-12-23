import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Star, ShoppingBag, Heart, Check } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const formatPrice = value => `₹${Number(value).toLocaleString('en-IN')}`;

export default function QuickViewModal() {
  const { quickViewProduct: product, setQuickViewProduct, addToCart, wishlist, toggleWishlist, trackRecentlyViewed } = useShop();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!product) return undefined;
    setQuantity(1);
    setSelectedColor(product.colors?.[0] || product.color || '');
    setSelectedSize(product.sizes?.[0] || '');
    setAdded(false);
    trackRecentlyViewed(product);
    const onKeyDown = event => {
      if (event.key === 'Escape') setQuickViewProduct(null);
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [product?.id]);

  if (!product) return null;
  const saved = wishlist.some(item => item.id === product.id);
  const sizes = product.sizes || (product.category === 'Fashion' ? ['S', 'M', 'L', 'XL'] : []);
  const colors = product.colors || [product.color || 'Classic'];
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  const handleAdd = () => {
    for (let index = 0; index < quantity; index += 1) addToCart({ ...product, selectedColor, selectedSize });
    setAdded(true);
  };

  return createPortal(
    <div className="quickview-backdrop" role="presentation" onMouseDown={event => {
      if (event.target === event.currentTarget) setQuickViewProduct(null);
    }}>
      <section className="quickview-modal" role="dialog" aria-modal="true" aria-labelledby="quickview-title">
        <button className="quickview-close" onClick={() => setQuickViewProduct(null)} aria-label="Close quick view"><X size={20}/></button>
        <div className="quickview-image"><img src={product.image} alt={product.name}/><span>{product.tag || 'SHOPSPHERE PICK'}</span></div>
        <div className="quickview-content">
          <div className="eyebrow">{product.category} / SHOPSPHERE EDIT</div>
          <h2 id="quickview-title">{product.name}</h2>
          <div className="quickview-rating"><Star size={15} fill="currentColor"/> {product.rating || 'New'} <span>({product.reviews || 0} reviews)</span></div>
          <div className="quickview-price">{formatPrice(product.price)} {product.oldPrice > product.price && <><del>{formatPrice(product.oldPrice)}</del><span>{discount}% OFF</span></>}</div>
          <p className="quickview-description">{product.description || 'A considered everyday essential, selected for its thoughtful details, dependable quality and timeless design.'}</p>
          {colors.length > 0 && <div className="quickview-option"><span>Colour <b>{selectedColor}</b></span><div className="quickview-chips">{colors.map(color => <button key={color} className={selectedColor === color ? 'selected' : ''} onClick={() => setSelectedColor(color)}>{color}</button>)}</div></div>}
          {sizes.length > 0 && <div className="quickview-option"><span>Size</span><div className="quickview-chips">{sizes.map(size => <button key={size} className={selectedSize === size ? 'selected' : ''} onClick={() => setSelectedSize(size)}>{size}</button>)}</div></div>}
          <div className="quickview-actions">
            <div className="qty-control"><button onClick={() => setQuantity(value => Math.max(1, value - 1))} aria-label="Decrease quantity">−</button><b>{quantity}</b><button onClick={() => setQuantity(value => value + 1)} aria-label="Increase quantity">+</button></div>
            <button className="btn btn-dark quickview-add" onClick={handleAdd}>{added ? <><Check size={17}/> Added to bag</> : <><ShoppingBag size={17}/> Add to bag</>}</button>
            <button className={`detail-wish ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button>
          </div>
          <small className="quickview-footnote">Complimentary delivery on orders over ₹1,999.</small>
        </div>
      </section>
    </div>, document.body
  );
}
