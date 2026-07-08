import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronDown, Mail, MessageSquare, Phone } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { scrollRevealProps } from '../../hooks/useScrollReveal';

const FAQS = [
  { q: 'How do I track my order?', a: 'Once your order is placed, you can view its status on the order confirmation screen, which shows each step from confirmation to delivery. A detailed order-tracking dashboard is coming soon to your account area.' },
  { q: 'What are your delivery hours?', a: 'We deliver 7 days a week from 7 AM to 11 PM. Most orders arrive within 60 minutes, depending on your location and order volume.' },
  { q: 'Can I change or cancel my order after placing it?', a: 'Orders can be changed or cancelled within 5 minutes of checkout by contacting support. After that, your order is already being picked and packed.' },
  { q: 'Do you offer refunds for damaged or missing items?', a: 'Yes — if any item arrives damaged, spoiled, or missing, contact support within 24 hours with your order number and we\'ll issue a refund or replacement.' },
  { q: 'How does the free delivery threshold work?', a: 'Orders over $50 (after any discounts) qualify for free delivery automatically. Orders below that include a flat $3.99 delivery fee.' },
  { q: 'Are coupon codes stackable?', a: 'Only one coupon code can be applied per order. Applying a new code will replace any previously applied coupon.' },
  { q: 'How do I update my delivery address?', a: 'You can enter a new shipping address directly on the checkout page each time you place an order.' },
];

export default function HelpCenter() {
  const [query, setQuery] = useState('');
  const [openIndex, setOpenIndex] = useState(0);

  const filtered = useMemo(
    () => FAQS.filter((f) => f.q.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <div>
      <PageHeader
        eyebrow="Help center"
        title="How can we help?"
        description="Search our most common questions, or reach out directly and our support team will get back to you."
      />

      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="relative">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40 dark:text-cream/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a topic (e.g. delivery, refund, coupon)"
            className="input pl-11 py-3.5"
          />
        </div>

        <div className="mt-8 space-y-3">
          {filtered.map((item, i) => {
            const open = openIndex === i;
            return (
              <motion.div key={item.q} {...scrollRevealProps(i * 0.04)} className="card overflow-hidden">
                <button
                  onClick={() => setOpenIndex(open ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="font-display font-semibold">{item.q}</span>
                  <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    <ChevronDown size={18} className="shrink-0 text-ink/50 dark:text-cream/50" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-ink/70 dark:text-cream/70">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-ink/60 dark:text-cream/60">
              No results for "{query}" — try a different search term.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="mb-6 text-center">
          <h2 className="font-display text-2xl font-semibold">Still need help?</h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { icon: Mail, title: 'Email us', sub: 'support@harvestandco.example' },
            { icon: MessageSquare, title: 'Live chat', sub: 'Available 7 AM – 11 PM daily' },
            { icon: Phone, title: 'Call us', sub: '1-800-555-0199' },
          ].map(({ icon: Icon, title, sub }, i) => (
            <motion.div key={title} {...scrollRevealProps(i * 0.08)} className="card flex flex-col items-center gap-2 p-6 text-center">
              <Icon size={22} className="text-leaf-600 dark:text-leaf-400" />
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-ink/60 dark:text-cream/60">{sub}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
