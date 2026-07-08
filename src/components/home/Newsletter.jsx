import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) {
      showToast('Please enter a valid email address', 'error');
      return;
    }
    showToast('You are subscribed! Check your inbox for a welcome offer.', 'success');
    setEmail('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-card bg-leaf-600 dark:bg-leaf-700 px-6 py-10 text-cream sm:px-12"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-citrus-400/30 blur-2xl" />
        <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              <Mail size={14} /> Newsletter
            </span>
            <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">Get 10% off your first order</h3>
            <p className="mt-1 text-sm text-cream/80">Weekly deals, seasonal recipes, and restock alerts.</p>
          </div>
          <form onSubmit={handleSubmit} className="flex w-full max-w-sm gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-full border-0 bg-cream/95 px-4 py-3 text-sm text-ink outline-none placeholder:text-ink/40 focus:ring-2 focus:ring-citrus-400"
            />
            <motion.button whileTap={{ scale: 0.9 }} type="submit" className="btn-accent shrink-0 !px-4">
              <Send size={16} />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
