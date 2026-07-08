import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, Wallet, Landmark, ShieldCheck, PartyPopper, MapPin } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { formatCurrency } from '../utils/format';
import DeliveryTracker from '../components/cart/DeliveryTracker';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useOrderStore } from '../store/orderStore';
import { useAddressStore } from '../store/addressStore';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit card', icon: CreditCard },
  { id: 'wallet', label: 'Digital wallet', icon: Wallet },
  { id: 'cod', label: 'Cash on delivery', icon: Landmark },
];

export default function Checkout() {
  const items = useCartStore((s) => s.items);
  const totals = useCartStore((s) => s.totals)();
  const clearCart = useCartStore((s) => s.clearCart);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { isAuthenticated, requireAuth, user } = useAuth();
  const addOrder = useOrderStore((s) => s.addOrder);
  const addresses = useAddressStore((s) => s.addresses);
  const addAddress = useAddressStore((s) => s.addAddress);
  const getDefault = useAddressStore((s) => s.getDefault);

  const defaultAddress = getDefault();
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress?.id || null);
  const [saveAddress, setSaveAddress] = useState(false);

  const [form, setForm] = useState({
    fullName: user?.name || defaultAddress?.fullName || '',
    email: user?.email || '',
    phone: defaultAddress?.phone || '',
    address: defaultAddress?.address || '',
    city: defaultAddress?.city || '',
    zip: defaultAddress?.zip || '',
  });
  const [payment, setPayment] = useState('card');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvc: '' });
  const [errors, setErrors] = useState({});
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => `HC-${Math.floor(100000 + Math.random() * 900000)}`);

  if (items.length === 0 && !orderPlaced) {
    navigate('/shop');
    return null;
  }

  if (!isAuthenticated) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
          <ShieldCheck size={36} />
        </div>
        <h1 className="font-display text-2xl font-semibold">Log in to check out</h1>
        <p className="text-ink/60 dark:text-cream/60">
          Please sign in so we can confirm your order and delivery details.
        </p>
        <button onClick={() => requireAuth(() => {})} className="btn-primary mt-2">
          Log in to continue
        </button>
      </div>
    );
  }

  const applySavedAddress = (addr) => {
    setSelectedAddressId(addr.id);
    setForm((f) => ({
      ...f,
      fullName: addr.fullName,
      phone: addr.phone,
      address: addr.address,
      city: addr.city,
      zip: addr.zip,
    }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (!/^\+?[0-9\s-]{7,15}$/.test(form.phone)) next.phone = 'Enter a valid phone number';
    if (!form.address.trim()) next.address = 'Address is required';
    if (!form.city.trim()) next.city = 'City is required';
    if (!/^[0-9A-Za-z\s-]{3,10}$/.test(form.zip)) next.zip = 'Enter a valid postal code';
    if (payment === 'card') {
      if (!/^[0-9\s]{13,19}$/.test(cardDetails.number)) next.cardNumber = 'Enter a valid card number';
      if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) next.expiry = 'Format MM/YY';
      if (!/^\d{3,4}$/.test(cardDetails.cvc)) next.cvc = 'Enter a valid CVC';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please fix the highlighted fields', 'error');
      return;
    }

    if (saveAddress && user) {
      addAddress({
        label: 'Saved address',
        fullName: form.fullName,
        phone: form.phone,
        address: form.address,
        city: form.city,
        zip: form.zip,
        isDefault: addresses.length === 0,
      });
    }

    addOrder({
      id: orderId,
      date: new Date().toISOString(),
      items,
      totals,
      address: { fullName: form.fullName, address: form.address, city: form.city, zip: form.zip },
      payment,
      status: 'Confirmed',
    });

    setOrderPlaced(true);
    clearCart();
    showToast('Order placed successfully!', 'success');
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-leaf-100 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400"
        >
          <PartyPopper size={36} />
        </motion.div>
        <h1 className="mt-6 font-display text-3xl font-semibold">Order confirmed!</h1>
        <p className="mt-2 text-ink/60 dark:text-cream/60">
          Thanks {form.fullName.split(' ')[0] || 'there'} — your order <span className="font-semibold text-ink dark:text-cream">#{orderId}</span> is on its way.
        </p>

        <div className="card mt-10 p-6">
          <DeliveryTracker activeStep={1} />
          <p className="mt-6 text-sm text-ink/60 dark:text-cream/60">
            Estimated delivery: <span className="font-semibold text-ink dark:text-cream">Today, within 60 minutes</span>
          </p>
        </div>

        <Link to="/shop" className="btn-primary mt-8 inline-flex">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold">Shipping information</h2>

            {user && addresses.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => applySavedAddress(addr)}
                    className={`flex items-center gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-medium transition ${
                      selectedAddressId === addr.id
                        ? 'border-leaf-600 bg-leaf-50 text-leaf-700 dark:border-leaf-400 dark:bg-leaf-900/30 dark:text-leaf-400'
                        : 'border-black/10 dark:border-white/10 hover:border-leaf-300'
                    }`}
                  >
                    <MapPin size={13} />
                    {addr.label} — {addr.city}
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Full name" error={errors.fullName} className="sm:col-span-2">
                <input className="input" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Jordan Rivera" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+1 555 123 4567" />
              </Field>
              <Field label="Address" error={errors.address} className="sm:col-span-2">
                <input className="input" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="123 Market Street" />
              </Field>
              <Field label="City" error={errors.city}>
                <input className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="Delhi" />
              </Field>
              <Field label="Postal code" error={errors.zip}>
                <input className="input" value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} placeholder="110001" />
              </Field>
            </div>

            {user && (
              <label className="mt-4 flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  checked={saveAddress}
                  onChange={(e) => setSaveAddress(e.target.checked)}
                  className="h-4 w-4 rounded accent-leaf-600"
                />
                Save this address for next time
              </label>
            )}
          </div>

          <div className="card p-6">
            <h2 className="font-display text-lg font-semibold">Payment method</h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {PAYMENT_METHODS.map(({ id, label, icon: Icon }) => (
                <button
                  type="button"
                  key={id}
                  onClick={() => setPayment(id)}
                  className={`flex flex-col items-center gap-2 rounded-xl border-2 px-4 py-4 text-sm font-semibold transition ${
                    payment === id
                      ? 'border-leaf-600 bg-leaf-50 text-leaf-700 dark:border-leaf-400 dark:bg-leaf-900/30 dark:text-leaf-400'
                      : 'border-black/10 dark:border-white/10 hover:border-leaf-300'
                  }`}
                >
                  <Icon size={20} />
                  {label}
                </button>
              ))}
            </div>

            <AnimatePresence>
              {payment === 'card' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-5 grid grid-cols-1 gap-4 overflow-hidden sm:grid-cols-2"
                >
                  <Field label="Card number" error={errors.cardNumber} className="sm:col-span-2">
                    <input className="input" value={cardDetails.number} onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })} placeholder="4242 4242 4242 4242" />
                  </Field>
                  <Field label="Expiry" error={errors.expiry}>
                    <input className="input" value={cardDetails.expiry} onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })} placeholder="MM/YY" />
                  </Field>
                  <Field label="CVC" error={errors.cvc}>
                    <input className="input" value={cardDetails.cvc} onChange={(e) => setCardDetails({ ...cardDetails, cvc: e.target.value })} placeholder="123" />
                  </Field>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-4 flex items-center gap-2 text-xs text-ink/50 dark:text-cream/50">
              <ShieldCheck size={14} /> Your payment information is encrypted and secure.
            </p>
          </div>
        </div>

        <div className="card h-fit space-y-4 p-6">
          <h2 className="font-display text-lg font-semibold">Order summary</h2>
          <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="text-sm font-medium leading-tight">{item.name}</p>
                  <p className="text-xs text-ink/50 dark:text-cream/50">Qty {item.qty}</p>
                </div>
                <span className="text-sm font-semibold">{formatCurrency(item.price * item.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 border-t border-black/5 dark:border-white/5 pt-4 text-sm">
            <div className="flex justify-between text-ink/70 dark:text-cream/70">
              <span>Subtotal</span><span>{formatCurrency(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-leaf-600 dark:text-leaf-400">
                <span>Discount</span><span>-{formatCurrency(totals.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink/70 dark:text-cream/70">
              <span>Delivery</span><span>{totals.delivery === 0 ? 'Free' : formatCurrency(totals.delivery)}</span>
            </div>
          </div>
          <div className="flex justify-between border-t border-black/5 dark:border-white/5 pt-4 font-display text-xl font-semibold">
            <span>Total</span><span>{formatCurrency(totals.total)}</span>
          </div>
          <button type="submit" className="btn-primary w-full">Place order</button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-xs font-semibold text-ink/70 dark:text-cream/70">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-tomato-500">{error}</span>}
    </label>
  );
}
