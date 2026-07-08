import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Leaf } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-leaf-50 via-cream to-cream dark:from-leaf-900/40 dark:via-charcoal-900 dark:to-charcoal-900" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-citrus-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 top-40 h-64 w-64 rounded-full bg-leaf-400/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="section-label">
            <Leaf size={14} /> Farm-fresh, delivered daily
          </span>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-6xl">
            Groceries picked fresh,
            <span className="relative ml-3 inline-block text-leaf-600 dark:text-leaf-400">
              delivered fast.
              <svg
                className="absolute -bottom-2 left-0 w-full text-citrus-500"
                viewBox="0 0 200 12"
                fill="none"
              >
                <path d="M2 9C40 2 160 2 198 9" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-6 max-w-md text-base text-ink/70 dark:text-cream/70 sm:text-lg">
            Shop hand-picked produce, pantry staples, and everyday essentials — sourced from
            local farms and on your doorstep in as little as 60 minutes.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.div whileTap={{ scale: 0.95 }}>
              <Link to="/shop" className="btn-primary">
                Start shopping <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.95 }}>
              <a href="#categories" className="btn-secondary">
                Browse categories
              </a>
            </motion.div>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-ink/60 dark:text-cream/60">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-leaf-600 dark:text-leaf-400" />
              Free delivery over $50
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <Leaf size={18} className="text-leaf-600 dark:text-leaf-400" />
              100% quality guarantee
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative"
        >
          <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-[2.5rem] border-8 border-paper dark:border-charcoal-800 shadow-soft">
            <img
              src="https://images.unsplash.com/photo-1706267701238-b4d69fc8f640?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Fresh grocery basket"
              className="h-full w-full object-cover"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute -left-6 bottom-8 hidden rounded-2xl bg-paper dark:bg-charcoal-800 px-4 py-3 shadow-card sm:block"
          >
            <p className="text-xs text-ink/50 dark:text-cream/50">Delivered in</p>
            <p className="font-display text-lg font-semibold text-leaf-700 dark:text-leaf-400">58 minutes</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="absolute -right-4 top-8 hidden rounded-2xl bg-paper dark:bg-charcoal-800 px-4 py-3 shadow-card sm:block"
          >
            <p className="text-xs text-ink/50 dark:text-cream/50">Rated by</p>
            <p className="font-display text-lg font-semibold">12,400+ shoppers</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
