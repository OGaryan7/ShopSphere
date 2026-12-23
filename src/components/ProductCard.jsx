import { Heart, ShoppingBag, Star, ArrowUpRight, Eye, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useState } from 'react';
export default function ProductCard({ product }) {
  const { addToCart, wishlist, toggleWishlist, setQuickViewProduct, compareList, toggleCompare } = useShop();
  const [imageLoaded, setImageLoaded] = useState(false);
  const saved = wishlist.some(item => item.id === product.id);
  const compared = compareList.some(item => item.id === product.id);
  const compareFull = compareList.length >= 3 && !compared;
  const handleCompare = () => toggleCompare(product);
  return <article className="product-card">
    <div className="product-image">
      <Link to={`/product/${product.id}`} className={`product-image-link ${imageLoaded ? 'image-loaded' : ''}`}><span className="image-skeleton" aria-hidden="true"/><img src={product.image} alt={product.name} loading="lazy" onLoad={() => setImageLoaded(true)} onError={e => { e.currentTarget.style.display = 'none'; setImageLoaded(true); }}/></Link>
      <span className="product-tag">{product.tag || 'SHOPSPHERE PICK'}</span>
      <button className={`wish-btn ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button>
      <div className="product-card-tools">
        <button onClick={() => setQuickViewProduct(product)} aria-label={`Quick view ${product.name}`}><Eye size={14}/> Quick view</button>
        <button className={compared ? 'is-compared' : ''} onClick={handleCompare} disabled={compareFull} title={compareFull ? 'You can compare up to 3 products' : ''} aria-label={compared ? 'Remove from comparison' : 'Compare product'}><Scale size={14}/> {compared ? 'Added' : 'Compare'}</button>
      </div>
      <button className="quick-add" onClick={() => addToCart(product)}><ShoppingBag size={15}/> Add to bag</button>
    </div>
    <div className="product-info"><div className="product-category">{product.category}</div><Link to={`/product/${product.id}`} className="product-name">{product.name}<ArrowUpRight size={15}/></Link><div className="product-bottom"><div><strong>₹{product.price.toLocaleString('en-IN')}</strong> {product.oldPrice > product.price && <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>}</div><span className="rating"><Star size={13} fill="currentColor"/> {product.rating}</span></div></div>
  </article>;
}
