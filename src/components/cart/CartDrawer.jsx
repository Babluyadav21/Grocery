import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { formatCurrency } from '../../utils/format';
import QuantitySelector from '../ui/QuantitySelector';
import { useAuth } from '../../context/AuthContext';

export default function CartDrawer() {
  const isOpen = useCartStore((s) => s.isDrawerOpen);
  const closeDrawer = useCartStore((s) => s.closeDrawer);
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const totals = useCartStore((s) => s.totals)();
  const { requireAuth } = useAuth();
  const navigate = useNavigate();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-40 bg-charcoal-900/50 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-cream dark:bg-charcoal-900 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/5 dark:border-white/5 px-5 py-4">
              <h2 className="font-display text-xl font-semibold">Your basket</h2>
              <button
                onClick={closeDrawer}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
                  <ShoppingBag size={28} />
                </div>
                <p className="font-display text-lg font-semibold">Your basket is empty</p>
                <p className="text-sm text-ink/60 dark:text-cream/60">
                  Add some fresh picks to get started.
                </p>
                <Link
                  to="/shop"
                  onClick={closeDrawer}
                  className="btn-primary mt-2"
                >
                  Browse products
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  <ul className="space-y-4">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.id}
                          layout
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="flex gap-3 overflow-hidden"
                        >
                          <img src={item.image} alt={item.name} className="h-20 w-20 shrink-0 rounded-xl object-cover" />
                          <div className="flex flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-semibold leading-tight">{item.name}</p>
                                <p className="text-xs text-ink/50 dark:text-cream/50">{item.unit}</p>
                              </div>
                              <button
                                onClick={() => removeItem(item.id)}
                                className="text-ink/30 dark:text-cream/40 hover:text-tomato-500"
                                aria-label="Remove item"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                            <div className="mt-auto flex items-center justify-between pt-2">
                              <QuantitySelector
                                qty={item.qty}
                                size="sm"
                                max={item.stock ?? 99}
                                onChange={(q) => updateQty(item.id, q)}
                              />
                              <span className="font-semibold text-leaf-700 dark:text-leaf-400">
                                {formatCurrency(item.price * item.qty)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                </div>

                <div className="space-y-3 border-t border-black/5 dark:border-white/5 px-5 py-4">
                  <div className="flex justify-between text-sm text-ink/70 dark:text-cream/70">
                    <span>Subtotal</span>
                    <span>{formatCurrency(totals.subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-ink/70 dark:text-cream/70">
                    <span>Delivery</span>
                    <span>{totals.delivery === 0 ? 'Free' : formatCurrency(totals.delivery)}</span>
                  </div>
                  <div className="flex justify-between font-display text-lg font-semibold">
                    <span>Total</span>
                    <span>{formatCurrency(totals.total)}</span>
                  </div>
                  <button
                    onClick={() =>
                      requireAuth(() => {
                        closeDrawer();
                        navigate('/checkout');
                      })
                    }
                    className="btn-primary w-full"
                  >
                    Checkout
                  </button>
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="block text-center text-sm font-semibold text-leaf-700 dark:text-leaf-400 underline underline-offset-4"
                  >
                    View full cart
                  </Link>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
