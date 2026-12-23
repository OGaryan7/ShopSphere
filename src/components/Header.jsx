import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Menu, X, UserRound, Scale, Clock3, Sun, Moon } from 'lucide-react';
import { useEffect } from 'react';
import { useShop } from '../context/ShopContext';
export default function Header() {
  const { cartCount, wishlist, compareList, recentlyViewed } = useShop();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('shopsphere-theme') === 'dark'; } catch { return false; } });
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('shopsphere-theme', dark ? 'dark' : 'light'); } catch {} }, [dark]);
  const navigate = useNavigate();
  const search = event => { event.preventDefault(); navigate('/products' + (query ? '?search=' + encodeURIComponent(query) : '')); setOpen(false); };
  return <><div className="topbar">A little something special, in every order. <span>Free shipping on orders above ₹1,999</span></div><header className="header">
    <Link to="/" className="brand"><span className="brand-mark">s.</span><span>shop<span className="brand-light">sphere</span><small>CURATED FOR EVERYDAY</small></span></Link>
    <nav className={open ? 'nav nav-open' : 'nav'}><NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink><NavLink to="/products" onClick={() => setOpen(false)}>Shop</NavLink><a href="/#categories" onClick={() => setOpen(false)}>Categories</a><a href="/#story" onClick={() => setOpen(false)}>Our story</a></nav>
    <form className="searchbox" onSubmit={search}><Search size={17}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products..."/><kbd>↵</kbd></form>
    <div className="head-actions"><button className="icon-btn theme-toggle" onClick={() => setDark(value => !value)} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light mode' : 'Dark mode'}>{dark ? <Sun/> : <Moon/>}</button><Link to="/login" className="icon-btn account" aria-label="Account"><UserRound/></Link><Link to="/recently-viewed" className="icon-btn header-extra" aria-label="Recently viewed"><Clock3/><i>{recentlyViewed.length}</i></Link><Link to="/compare" className="icon-btn header-extra" aria-label="Compare products"><Scale/><i>{compareList.length}</i></Link><Link to="/wishlist" className="icon-btn" aria-label="Wishlist"><Heart/><i>{wishlist.length}</i></Link><Link to="/cart" className="icon-btn" aria-label="Cart"><ShoppingBag/><i>{cartCount}</i></Link><button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></div>
  </header></>;
}
