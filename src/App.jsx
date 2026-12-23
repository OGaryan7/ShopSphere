import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import CompareBar from './components/CompareBar';
import Toast from './components/Toast';
import ShoppingAssistant from './components/ShoppingAssistant';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Auth from './pages/Auth';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import Compare from './pages/Compare';
import RecentlyViewed from './pages/RecentlyViewed';
import { ShopProvider } from './context/ShopContext';
import './styles.css';

function Layout({ children }) {
  return <><Header/>{children}<Footer/><QuickViewModal/><CompareBar/><Toast/><ShoppingAssistant/></>;
}
export default function App() {
  return <ShopProvider><BrowserRouter><Routes>
    <Route path="/" element={<Layout><Home/></Layout>}/>
    <Route path="/products" element={<Layout><Products/></Layout>}/>
    <Route path="/product/:id" element={<Layout><ProductDetails/></Layout>}/>
    <Route path="/cart" element={<Layout><Cart/></Layout>}/>
    <Route path="/wishlist" element={<Layout><Wishlist/></Layout>}/>
    <Route path="/login" element={<Layout><Auth/></Layout>}/>
    <Route path="/register" element={<Layout><Auth register/></Layout>}/>
    <Route path="/checkout" element={<Layout><Checkout/></Layout>}/>
    <Route path="/compare" element={<Layout><Compare/></Layout>}/>
    <Route path="/recently-viewed" element={<Layout><RecentlyViewed/></Layout>}/>
    <Route path="/admin" element={<Admin/>}/>
  </Routes></BrowserRouter></ShopProvider>;
}
