import { Link } from 'react-router-dom';
import { ArrowLeft, X, Scale } from 'lucide-react';
import { useShop } from '../context/ShopContext';
const money = value => `₹${Number(value).toLocaleString('en-IN')}`;
export default function Compare() {
  const { compareList, removeFromCompare, clearCompare } = useShop();
  if (!compareList.length) return <main className="page-wrap"><div className="empty-state"><Scale size={34}/><h2>Your comparison is empty</h2><p>Add up to three products from the collection to compare them side by side.</p><Link className="btn btn-dark" to="/products">Explore products</Link></div></main>;
  const rows = [
    ['Price', product => money(product.price)],
    ['Original price', product => product.oldPrice ? money(product.oldPrice) : '—'],
    ['Rating', product => product.rating ? `${product.rating} / 5` : 'Not rated'],
    ['Category', product => product.category || '—'],
    ['Colour', product => (product.colors || [product.color]).filter(Boolean).join(', ') || '—'],
    ['Available sizes', product => (product.sizes || (product.category === 'Fashion' ? ['S', 'M', 'L', 'XL'] : [])).join(', ') || 'Not applicable'],
    ['Customer reviews', product => product.reviews ?? '—'],
    ['Offer', product => product.tag || '—']
  ];
  return <main className="page-wrap compare-page">
    <Link to="/products" className="back-link"><ArrowLeft size={16}/> Back to collection</Link>
    <div className="page-title-row"><div><div className="page-kicker">MAKE THE RIGHT PICK</div><h1>Compare your <em>favourites.</em></h1><p>Review the details side by side before you decide.</p></div><button className="compare-clear-page" onClick={clearCompare}>Clear comparison</button></div>
    <div className="compare-table-wrap"><table className="compare-table"><thead><tr><th>Product details</th>{compareList.map(product => <th key={product.id}><div className="compare-product-head"><button onClick={() => removeFromCompare(product.id)} aria-label={`Remove ${product.name}`}><X size={15}/></button><img src={product.image} alt={product.name}/><strong>{product.name}</strong><span>{money(product.price)}</span><Link to={`/product/${product.id}`}>View product</Link></div></th>)}</tr></thead><tbody>{rows.map(([label, getValue]) => <tr key={label}><th>{label}</th>{compareList.map(product => <td key={product.id}>{getValue(product)}</td>)}</tr>)}</tbody></table></div>
    <div className="compare-footer"><span>{compareList.length} of 3 products selected</span><Link to="/products" className="text-link">Add another product</Link></div>
  </main>;
}
