import { ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
export default function CompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useShop();
  if (!compareList.length) return null;
  return <aside className="compare-bar" aria-label="Product comparison tray">
    <div className="compare-bar-items"><strong>Compare products <span>{compareList.length}/3</span></strong>
      {compareList.map(product => <div className="compare-mini" key={product.id}><img src={product.image} alt=""/><span>{product.name}</span><button onClick={() => removeFromCompare(product.id)} aria-label={`Remove ${product.name}`}><X size={13}/></button></div>)}
    </div>
    <div className="compare-bar-actions"><button className="compare-clear" onClick={clearCompare}>Clear</button><Link className="btn btn-dark" to="/compare">Compare now <ArrowRight size={15}/></Link></div>
  </aside>;
}
