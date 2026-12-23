import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from './ProductCard';
export default function RecentlyViewedSection() {
  const { recentlyViewed } = useShop();
  if (!recentlyViewed.length) return null;
  return <section className="section recently-section"><div className="section-heading"><div><div className="eyebrow"><Clock3 size={13} style={{ verticalAlign: 'middle', marginRight: 5 }}/> PICK UP WHERE YOU LEFT OFF</div><h2>Recently <em>viewed.</em></h2><p className="section-subtitle">Your latest discoveries, ready when you are.</p></div><Link className="text-link" to="/recently-viewed">View all <ArrowUpRight size={16}/></Link></div><div className="product-grid">{recentlyViewed.slice(0, 4).map(product => <ProductCard key={product.id} product={product}/>)}</div></section>;
}
