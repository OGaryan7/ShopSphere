import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Trash2, ShoppingBag, TicketPercent, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
export default function Cart(){
  const {cart,updateQty,cartTotal,appliedCoupon,discountAmount,applyCoupon,removeCoupon,finalTotal}=useShop();
  const [couponCode,setCouponCode]=useState('');
  const shipping=cartTotal>=1999||cartTotal===0||appliedCoupon?.type==='shipping'?0:99;
  const payable=finalTotal+shipping;
  return <main className="page-wrap cart-page"><div className="page-kicker">YOUR SHOPPING BAG</div><h1>A few good <em>choices.</em></h1>
  {!cart.length?<div className="empty-state"><div className="empty-icon"><ShoppingBag/></div><h2>Your bag is taking a little break.</h2><p>Let's find something you'll love.</p><Link to="/products" className="btn btn-dark">Explore the collection <ArrowRight size={16}/></Link></div>:
  <div className="cart-layout"><div className="cart-items"><div className="cart-table-head"><span>PRODUCT</span><span>QUANTITY</span><span>SUBTOTAL</span></div>{cart.map(item=><div className="cart-item" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-item-info"><span>{item.category}</span><h3>{item.name}</h3><b>₹{item.price.toLocaleString('en-IN')}</b></div><div className="qty-control"><button onClick={()=>updateQty(item.id,item.qty-1)} aria-label="Decrease quantity"><Minus size={13}/></button><b>{item.qty}</b><button onClick={()=>updateQty(item.id,item.qty+1)} aria-label="Increase quantity"><Plus size={13}/></button></div><strong>₹{(item.price*item.qty).toLocaleString('en-IN')}</strong><button className="remove-btn" onClick={()=>updateQty(item.id,0)} aria-label="Remove item"><Trash2 size={17}/></button></div>)}<Link to="/products" className="continue-link">← Continue shopping</Link></div>
  <aside className="summary-card"><h2>Order summary</h2><div><span>Subtotal</span><b>₹{cartTotal.toLocaleString('en-IN')}</b></div>
  <div className="coupon-box"><label htmlFor="coupon-input"><TicketPercent size={15}/> Have a coupon?</label><div className="coupon-entry"><input id="coupon-input" value={couponCode} onChange={e=>setCouponCode(e.target.value)} placeholder="Enter coupon code"/><button onClick={()=>{if(applyCoupon(couponCode))setCouponCode('')}}>Apply</button></div>{appliedCoupon&&<div className="applied-coupon"><span><b>{appliedCoupon.code}</b> · {appliedCoupon.label}</span><button onClick={removeCoupon} aria-label="Remove coupon"><X size={14}/></button></div>}<small>Try: WELCOME10 · SPHERE15 · FREESHIP</small></div>
  {discountAmount>0&&<div className="discount-line"><span>Discount ({appliedCoupon.code})</span><b>−₹{discountAmount.toLocaleString('en-IN')}</b></div>}<div><span>Delivery</span><b>{shipping===0?'FREE':'₹'+shipping}</b></div><div className="summary-total"><span>Total</span><strong>₹{payable.toLocaleString('en-IN')}</strong></div><p>Taxes included where applicable.</p><Link to="/checkout" className="btn btn-dark checkout-btn">Continue to checkout <ArrowRight size={16}/></Link><small>Secure checkout · Easy returns</small></aside></div>}</main>
}
