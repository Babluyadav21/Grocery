import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '../../data/products';
import { scrollRevealProps } from '../../hooks/useScrollReveal';

export default function Testimonials() {
  return (
    <section className="bg-leaf-700 dark:bg-charcoal-800 py-16 text-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="mb-10 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            Loved by shoppers
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">What our customers say</h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              {...scrollRevealProps(i * 0.1)}
              className="rounded-card bg-cream/10 p-6 backdrop-blur"
            >
              <Quote className="mb-3 text-citrus-400" size={28} />
              <p className="text-sm leading-relaxed text-cream/90">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-cream/60">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
