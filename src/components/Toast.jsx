import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
export default function Toast() {
  const { toast } = useShop();
  if (!toast) return null;
  const Icon = toast.type === 'error' ? AlertCircle : toast.type === 'info' ? Info : CheckCircle2;
  return <div className={`shop-toast toast-${toast.type}`} role="status" aria-live="polite"><Icon size={18}/><span>{toast.message}</span></div>;
}
