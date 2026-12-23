import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import ProductCard from '../components/ProductCard';

const categories = ['All', 'Electronics', 'Fashion', 'Home & Living', 'Accessories'];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [sort, setSort] = useState('featured');
  const [category, setCategory] = useState(params.get('category') || 'All');
  const search = params.get('search') || '';
  const { catalogProducts, isProductsLoading, productsError } = useShop();

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    const list = catalogProducts.filter(product =>
      (category === 'All' || product.category === category) &&
      (`${product.name} ${product.category} ${product.subcategory || ''} ${product.brand || ''}`.toLowerCase().includes(query))
    );
    if (sort === 'low') list.sort((a, b) => a.price - b.price);
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [catalogProducts, category, sort, search]);

  const clearFilters = () => { setCategory('All'); setParams({}); };

  return <main className="page-wrap">
    <div className="page-kicker">THE SHOPSPHERE COLLECTION</div>
    <div className="page-title-row">
      <div><h1>Find your <em>favourites.</em></h1><p>Useful little luxuries, everyday essentials and everything in between.</p></div>
      <span className="result-count">{filtered.length} PRODUCTS</span>
    </div>

    {isProductsLoading && <div className="catalog-status" role="status">Loading the expanded product catalogue… Showing sample products in the meantime.</div>}
    {!isProductsLoading && productsError && <div className="catalog-status catalog-status-warning" role="status">{productsError}</div>}
    {!isProductsLoading && !productsError && <div className="catalog-status" role="status">Showing {filtered.length} products from the DummyJSON sample catalogue. Sample prices are scaled for this INR demo.</div>}

    <div className="catalog-toolbar">
      <div className="filter-tabs"><SlidersHorizontal size={16}/>{categories.map(item => <button className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>
      <label className="sort-select">Sort by <select value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select><ChevronDown size={15}/></label>
    </div>

    {filtered.length ? <div className="product-grid catalog-grid">{filtered.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><h2>No products found</h2><p>Try another search or category.</p><button className="btn btn-dark" onClick={clearFilters}>Clear filters</button></div>}
  </main>;
}
