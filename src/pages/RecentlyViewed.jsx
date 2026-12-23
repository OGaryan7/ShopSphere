import { Link } from 'react-router-dom';
import { ArrowLeft, Clock3 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';
export default function RecentlyViewed() {
  const { recentlyViewed } = useShop();
  return <main className="page-wrap recently-page">
    <Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to collection</Link>
    <div className="page-kicker">PICK UP WHERE YOU LEFT OFF</div><div className="page-title-row"><div><h1>Recently <em>viewed.</em></h1><p>Your latest product discoveries, all in one place.</p></div><span className="result-count">{recentlyViewed.length} PRODUCTS</span></div>
    {recentlyViewed.length ? <div className="product-grid catalog-grid">{recentlyViewed.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><Clock3 size={34}/><h2>No recently viewed products</h2><p>Products you open will appear here, so you can find them again easily.</p><Link to="/products" className="btn btn-dark">Explore collection</Link></div>}
  </main>;
}
