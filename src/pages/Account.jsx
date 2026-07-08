import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, MapPin, Award, Heart, Plus, Trash2, Star, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOrderStore } from '../store/orderStore';
import { useAddressStore } from '../store/addressStore';
import { useWishlistStore } from '../store/wishlistStore';
import { formatCurrency } from '../utils/format';
import { useToast } from '../context/ToastContext';

const TABS = [
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'addresses', label: 'Addresses', icon: MapPin },
  { id: 'loyalty', label: 'Loyalty', icon: Award },
];

export default function Account() {
  const { user } = useAuth();
  const [tab, setTab] = useState('orders');

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf-600 text-2xl font-bold text-cream dark:bg-leaf-500 dark:text-charcoal-900">
          {user.name?.[0]?.toUpperCase() || 'U'}
        </span>
        <div>
          <h1 className="font-display text-2xl font-semibold sm:text-3xl">{user.name}</h1>
          <p className="text-sm text-ink/60 dark:text-cream/60">{user.email}</p>
        </div>
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto border-b border-black/10 dark:border-white/10">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`relative flex shrink-0 items-center gap-2 px-4 py-3 text-sm font-semibold transition ${
              tab === id ? 'text-leaf-700 dark:text-leaf-400' : 'text-ink/50 dark:text-cream/50'
            }`}
          >
            <Icon size={15} /> {label}
            {tab === id && (
              <motion.span layoutId="account-tab-underline" className="absolute -bottom-px left-0 right-0 h-0.5 bg-leaf-600 dark:bg-leaf-400" />
            )}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          {tab === 'orders' && <OrdersPanel key="orders" />}
          {tab === 'addresses' && <AddressesPanel key="addresses" />}
          {tab === 'loyalty' && <LoyaltyPanel key="loyalty" />}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Fade({ children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
      {children}
    </motion.div>
  );
}

function OrdersPanel() {
  const orders = useOrderStore((s) => s.orders);

  if (orders.length === 0) {
    return (
      <Fade>
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <Package size={36} className="text-ink/30 dark:text-cream/30" />
          <p className="font-display text-lg font-semibold">No orders yet</p>
          <p className="text-sm text-ink/60 dark:text-cream/60">Your placed orders will show up here.</p>
          <Link to="/shop" className="btn-primary mt-2">Start shopping</Link>
        </div>
      </Fade>
    );
  }

  return (
    <Fade>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="card p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-display font-semibold">#{order.id}</p>
                <p className="text-xs text-ink/50 dark:text-cream/50">
                  {new Date(order.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <span className="rounded-tag bg-leaf-100 dark:bg-leaf-900/40 px-2.5 py-1 text-xs font-semibold text-leaf-700 dark:text-leaf-400">
                {order.status || 'Delivered'}
              </span>
            </div>
            <div className="mt-3 flex -space-x-2">
              {order.items.slice(0, 5).map((item) => (
                <img key={item.id} src={item.image} alt={item.name} className="h-10 w-10 rounded-full border-2 border-paper dark:border-charcoal-800 object-cover" />
              ))}
              {order.items.length > 5 && (
                <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-paper dark:border-charcoal-800 bg-leaf-50 dark:bg-leaf-900/40 text-xs font-semibold text-leaf-700 dark:text-leaf-400">
                  +{order.items.length - 5}
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-ink/60 dark:text-cream/60">{order.items.length} item{order.items.length !== 1 ? 's' : ''}</span>
              <span className="font-display text-lg font-semibold">{formatCurrency(order.totals.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </Fade>
  );
}

function AddressesPanel() {
  const addresses = useAddressStore((s) => s.addresses);
  const addAddress = useAddressStore((s) => s.addAddress);
  const removeAddress = useAddressStore((s) => s.removeAddress);
  const setDefault = useAddressStore((s) => s.setDefault);
  const { showToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ label: 'Home', fullName: '', phone: '', address: '', city: '', zip: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.address.trim() || !form.city.trim() || !form.zip.trim()) {
      showToast('Please fill in all address fields', 'error');
      return;
    }
    addAddress(form);
    setForm({ label: 'Home', fullName: '', phone: '', address: '', city: '', zip: '' });
    setShowForm(false);
    showToast('Address saved', 'success');
  };

  return (
    <Fade>
      <div className="space-y-4">
        {addresses.map((addr) => (
          <div key={addr.id} className="card flex items-start justify-between gap-4 p-5">
            <div>
              <div className="flex items-center gap-2">
                <p className="font-display font-semibold">{addr.label}</p>
                {addr.isDefault && (
                  <span className="rounded-tag bg-leaf-100 dark:bg-leaf-900/40 px-2 py-0.5 text-[11px] font-semibold text-leaf-700 dark:text-leaf-400">
                    Default
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-ink/70 dark:text-cream/70">{addr.fullName} · {addr.phone}</p>
              <p className="text-sm text-ink/60 dark:text-cream/60">{addr.address}, {addr.city} {addr.zip}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              {!addr.isDefault && (
                <button onClick={() => setDefault(addr.id)} className="text-xs font-semibold text-leaf-700 dark:text-leaf-400 underline underline-offset-4">
                  Set default
                </button>
              )}
              <button onClick={() => removeAddress(addr.id)} className="text-ink/30 dark:text-cream/40 hover:text-tomato-500">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}

        {showForm ? (
          <form onSubmit={handleAdd} className="card space-y-3 p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input className="input" placeholder="Label (e.g. Home, Work)" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
              <input className="input" placeholder="Full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              <input className="input" placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
              <input className="input" placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
              <input className="input sm:col-span-2" placeholder="Street address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
              <input className="input" placeholder="Postal code" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="btn-primary !px-4 !py-2 text-sm">Save address</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary !px-4 !py-2 text-sm">Cancel</button>
            </div>
          </form>
        ) : (
          <button onClick={() => setShowForm(true)} className="btn-secondary w-full sm:w-auto">
            <Plus size={16} /> Add new address
          </button>
        )}
      </div>
    </Fade>
  );
}

function LoyaltyPanel() {
  const totalSpent = useOrderStore((s) => s.totalSpent());
  const orderCount = useOrderStore((s) => s.orders.length);
  const wishCount = useWishlistStore((s) => s.ids.length);
  const points = Math.floor(totalSpent);
  const nextTierAt = 100;
  const progress = Math.min(100, (points / nextTierAt) * 100);

  return (
    <Fade>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="card p-6 text-center">
          <Star className="mx-auto text-citrus-500" size={26} />
          <p className="mt-2 font-display text-3xl font-bold">{points}</p>
          <p className="text-xs text-ink/60 dark:text-cream/60">Loyalty points</p>
        </div>
        <div className="card p-6 text-center">
          <ShieldCheck className="mx-auto text-leaf-600 dark:text-leaf-400" size={26} />
          <p className="mt-2 font-display text-3xl font-bold">{orderCount}</p>
          <p className="text-xs text-ink/60 dark:text-cream/60">Orders placed</p>
        </div>
        <div className="card p-6 text-center">
          <Heart className="mx-auto text-tomato-500" size={26} />
          <p className="mt-2 font-display text-3xl font-bold">{wishCount}</p>
          <p className="text-xs text-ink/60 dark:text-cream/60">Saved items</p>
        </div>
      </div>

      <div className="card mt-5 p-6">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Progress to Gold tier</span>
          <span className="text-ink/50 dark:text-cream/50">{points} / {nextTierAt} pts</span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full rounded-full bg-citrus-500"
          />
        </div>
        <p className="mt-2 text-xs text-ink/50 dark:text-cream/50">
          Earn 1 point for every dollar spent. Reach {nextTierAt} points to unlock Gold tier perks like free priority delivery.
        </p>
      </div>
    </Fade>
  );
}
