import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Sparkles, X, Send, ShoppingBag, ArrowUpRight, RotateCcw, MessageCircle } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const starters = ['Show me products under ₹2,500', 'Recommend top-rated products', 'I need something for my home'];
const money = value => `₹${Number(value).toLocaleString('en-IN')}`;
const assistantEndpoint = import.meta.env.VITE_AI_ASSISTANT_ENDPOINT;

function findProducts(query, catalogProducts) {
  const text = query.toLowerCase();
  const budgetMatch = text.match(/(?:under|below|less than|within|budget(?: of)?|₹|rs\.?\s*)(?:₹|rs\.?\s*)?([\d,]+)/i);
  const budget = budgetMatch ? Number(budgetMatch[1].replace(/,/g, '')) : null;
  const category = ['electronics', 'fashion', 'accessories', 'home & living', 'home', 'living'].find(item => text.includes(item));
  const keywords = text.replace(/[^a-z0-9\s&]/g, ' ').split(/\s+/).filter(word => word.length > 2 && !['show','find','need','want','some','with','under','below','less','than','within','recommend','suggest','products','product','please','best','top','rated','something','for','me','give','the','and','from','around','price','budget'].includes(word));
  let list = [...catalogProducts];
  if (category) {
    const normalized = category === 'home' || category === 'living' ? 'home & living' : category;
    list = list.filter(product => product.category.toLowerCase() === normalized);
  }
  if (budget !== null) list = list.filter(product => product.price <= budget);
  if (keywords.length) {
    const matched = list.filter(product => keywords.some(word => `${product.name} ${product.category} ${product.color} ${product.tag}`.toLowerCase().includes(word)));
    if (matched.length) list = matched;
  }
  if (/top|rating|rated|popular|best/i.test(text)) list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
  else if (budget !== null) list.sort((a, b) => a.price - b.price);
  return { items: list.slice(0, 3), budget, category };
}

function getReply(query, catalogProducts) {
  const { items, budget, category } = findProducts(query, catalogProducts);
  if (!items.length) {
    return { text: `I couldn't find an exact match${budget ? ` under ${money(budget)}` : ''}. Try another category or a higher budget. You can also browse the full collection.`, items: [] };
  }
  const intro = budget
    ? `Here ${items.length === 1 ? 'is a match' : 'are some options'} within ${money(budget)}.`
    : category
      ? `Here are a few picks from ${category === 'home' ? 'Home & Living' : category}.`
      : /top|rating|rated|popular|best/i.test(query)
        ? 'These are some of our highest-rated picks.'
        : 'I picked a few products that may fit what you are looking for.';
  return { text: `${intro} You can view the details or add an item to your bag.`, items };
}

export default function ShoppingAssistant() {
  const { addToCart, setQuickViewProduct, catalogProducts } = useShop();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ id: 1, role: 'assistant', text: 'Hi! I’m Sphere, your shopping assistant. Tell me what you’re looking for, your preferred category or your budget, and I’ll help you find a match.' }]);
  const [busy, setBusy] = useState(false);
  const endRef = useRef(null);
  const suggestions = useMemo(() => starters, []);

  useEffect(() => { if (open) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, open, busy]);
  const sendMessage = async (value = input) => {
    const query = value.trim();
    if (!query || busy) return;
    setMessages(old => [...old, { id: Date.now(), role: 'user', text: query }]);
    setInput('');
    setBusy(true);
    try {
      let reply;
      if (assistantEndpoint) {
        const response = await fetch(assistantEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: query })
        });
        if (!response.ok) throw new Error(`Assistant request failed (${response.status})`);
        const result = await response.json();
        const ids = result.recommendedProductIds || result.productIds || [];
        const items = ids.map(id => catalogProducts.find(product => String(product.id) === String(id) || String(product.sourceId) === String(id))).filter(Boolean).slice(0, 3);
        reply = { text: result.reply || result.message || 'Here are some recommendations for you.', items };
      } else {
        await new Promise(resolve => window.setTimeout(resolve, 420));
        reply = getReply(query, catalogProducts);
      }
      setMessages(old => [...old, { id: Date.now() + 1, role: 'assistant', ...reply }]);
    } catch (error) {
      const fallback = getReply(query, catalogProducts);
      setMessages(old => [...old, { id: Date.now() + 1, role: 'assistant', text: `I couldn't reach the AI service, so here are catalogue-based suggestions instead. ${fallback.text}`, items: fallback.items }]);
    } finally {
      setBusy(false);
    }
  };
  const resetChat = () => setMessages([{ id: Date.now(), role: 'assistant', text: 'Fresh start! What would you like to find today?' }]);

  return <>
    {open && <section className="sphere-chat-panel" aria-label="ShopSphere shopping assistant">
      <header className="sphere-chat-head">
        <div className="sphere-chat-avatar"><Bot size={20}/></div>
        <div><strong>Sphere Assistant</strong><span><i/> Online · {assistantEndpoint ? 'API mode' : 'Demo mode'}</span></div>
        <button type="button" aria-label="Start new chat" title="New chat" onClick={resetChat}><RotateCcw size={16}/></button>
        <button type="button" aria-label="Close assistant" onClick={() => setOpen(false)}><X size={19}/></button>
      </header>
      <div className="sphere-chat-body" aria-live="polite">
        <div className="sphere-chat-note"><Sparkles size={13}/> Product suggestions based on the ShopSphere catalogue</div>
        {messages.map(message => <div className={`sphere-message ${message.role}`} key={message.id}>
          {message.role === 'assistant' && <span className="sphere-message-avatar"><Bot size={14}/></span>}
          <div className="sphere-message-content">
            <p>{message.text}</p>
            {message.items?.length > 0 && <div className="sphere-recommendations">{message.items.map(product => <article className="sphere-product" key={product.id}>
              <img src={product.image} alt={product.name}/>
              <div className="sphere-product-info"><small>{product.category}</small><strong>{product.name}</strong><span>★ {product.rating} <b>{money(product.price)}</b></span>
                <div><button type="button" onClick={() => setQuickViewProduct(product)}>Quick view <ArrowUpRight size={12}/></button><button type="button" onClick={() => addToCart(product)}><ShoppingBag size={12}/> Add</button></div>
              </div>
            </article>)}</div>}
            {message.role === 'assistant' && message.items?.length === 0 && <Link className="sphere-browse-link" to="/products" onClick={() => setOpen(false)}>Browse all products <ArrowUpRight size={13}/></Link>}
          </div>
        </div>)}
        {messages.length === 1 && <div className="sphere-starters">{suggestions.map(item => <button type="button" key={item} onClick={() => sendMessage(item)}>{item} <ArrowUpRight size={12}/></button>)}</div>}
        {busy && <div className="sphere-typing"><span/><span/><span/> Finding products…</div>}
        <div ref={endRef}/>
      </div>
      <form className="sphere-chat-compose" onSubmit={event => { event.preventDefault(); sendMessage(); }}>
        <input value={input} onChange={event => setInput(event.target.value)} placeholder="Ask about products or budget…" aria-label="Message shopping assistant" maxLength={240}/>
        <button type="submit" disabled={!input.trim() || busy} aria-label="Send message"><Send size={17}/></button>
      </form>
      <div className="sphere-chat-disclaimer">{assistantEndpoint ? 'AI service connected through your backend' : 'Demo recommendations · No external AI service connected'}</div>
    </section>}
    <button className={`sphere-chat-launcher ${open ? 'active' : ''}`} type="button" onClick={() => setOpen(value => !value)} aria-label={open ? 'Close shopping assistant' : 'Open shopping assistant'}>
      {open ? <X size={22}/> : <><MessageCircle size={21}/><span>Ask Sphere</span><i><Sparkles size={11}/></i></>}
    </button>
  </>;
}
