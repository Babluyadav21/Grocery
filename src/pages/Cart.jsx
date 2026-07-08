import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, Tag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import QuantitySelector from '../components/ui/QuantitySelector';
import { formatCurrency } from '../utils/format';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const applyCoupon = useCartStore((s) => s.applyCoupon);
  const removeCoupon = useCartStore((s) => s.removeCoupon);
  const coupon = useCartStore((s) => s.coupon);
  const totals = useCartStore((s) => s.totals)();
  const [couponInput, setCouponInput] = useState('');
  const { showToast } = useToast();
  const { requireAuth } = useAuth();
  const navigate = useNavigate();

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const result = applyCoupon(couponInput);
    if (result.success) {
      showToast(`Coupon applied: ${(result.discount * 100).toFixed(0)}% off`, 'success');
      setCouponInput('');
    } else {
      showToast('Invalid coupon code', 'error');
    }
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
          <ShoppingBag size={36} />
        </div>
        <h1 className="font-display text-2xl font-semibold">Your basket is empty</h1>
        <p className="text-ink/60 dark:text-cream/60">Looks like you haven't added anything yet. Let's fix that.</p>
        <Link to="/shop" className="btn-primary mt-2">Browse products <ArrowRight size={16} /></Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">Your basket</h1>
      <p className="mt-2 text-ink/60 dark:text-cream/60">{items.length} item{items.length !== 1 ? 's' : ''} in your basket</p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40, height: 0 }}
                className="card flex gap-4 p-4"
              >
                <img src={item.image} alt={item.name} className="h-24 w-24 shrink-0 rounded-xl object-cover sm:h-28 sm:w-28" />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display font-semibold">{item.name}</p>
                      <p className="text-xs text-ink/50 dark:text-cream/50">{item.unit}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-ink/30 dark:text-cream/40 hover:text-tomato-500"
                      aria-label="Remove"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <QuantitySelector qty={item.qty} max={item.stock ?? 99} onChange={(q) => updateQty(item.id, q)} />
                    <span className="font-display text-lg font-semibold text-leaf-700 dark:text-leaf-400">
                      {formatCurrency(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        <div className="card h-fit space-y-5 p-6">
          <h2 className="font-display text-lg font-semibold">Order summary</h2>

          <form onSubmit={handleApplyCoupon} className="flex gap-2">
            <div className="relative flex-1">
              <Tag size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-cream/40" />
              <input
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Coupon code"
                className="input pl-9"
              />
            </div>
            <button type="submit" className="btn-secondary !px-4 !py-2 text-sm">Apply</button>
          </form>
          {coupon && (
            <div className="flex items-center justify-between rounded-lg bg-leaf-50 dark:bg-leaf-900/30 px-3 py-2 text-sm">
              <span className="font-semibold text-leaf-700 dark:text-leaf-400">
                {coupon.code} applied ({(coupon.discount * 100).toFixed(0)}% off)
              </span>
              <button onClick={removeCoupon} className="text-ink/50 dark:text-cream/50 hover:text-tomato-500">Remove</button>
            </div>
          )}
          <p className="text-xs text-ink/50 dark:text-cream/50">Try: FRESH10, HARVEST20, or WELCOME5</p>

          <div className="space-y-2 border-t border-black/5 dark:border-white/5 pt-4 text-sm">
            <div className="flex justify-between text-ink/70 dark:text-cream/70">
              <span>Subtotal</span>
              <span>{formatCurrency(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-leaf-600 dark:text-leaf-400">
                <span>Discount</span>
                <span>-{formatCurrency(totals.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-ink/70 dark:text-cream/70">
              <span>Delivery</span>
              <span>{totals.delivery === 0 ? 'Free' : formatCurrency(totals.delivery)}</span>
            </div>
            {totals.delivery > 0 && (
              <p className="text-xs text-citrus-600">
                Add {formatCurrency(totals.freeDeliveryThreshold - (totals.subtotal - totals.discount))} more for free delivery
              </p>
            )}
          </div>

          <div className="flex justify-between border-t border-black/5 dark:border-white/5 pt-4 font-display text-xl font-semibold">
            <span>Total</span>
            <span>{formatCurrency(totals.total)}</span>
          </div>

          <button
            onClick={() => requireAuth(() => navigate('/checkout'))}
            className="btn-primary w-full"
          >
            Proceed to checkout <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
