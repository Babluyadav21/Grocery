import { Minus, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function QuantitySelector({ qty, onChange, min = 1, max = 99, size = 'md' }) {
  const dims = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10';
  return (
    <div className="inline-flex items-center rounded-full border border-black/10 dark:border-white/10 bg-paper dark:bg-charcoal-800">
      <motion.button
        whileTap={{ scale: 0.85 }}
        type="button"
        onClick={() => onChange(Math.max(min, qty - 1))}
        disabled={qty <= min}
        className={`${dims} flex items-center justify-center rounded-full text-leaf-700 dark:text-leaf-400 disabled:opacity-30`}
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </motion.button>
      <span className="w-8 text-center text-sm font-semibold select-none">{qty}</span>
      <motion.button
        whileTap={{ scale: 0.85 }}
        type="button"
        onClick={() => onChange(Math.min(max, qty + 1))}
        disabled={qty >= max}
        className={`${dims} flex items-center justify-center rounded-full text-leaf-700 dark:text-leaf-400 disabled:opacity-30`}
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </motion.button>
    </div>
  );
}
