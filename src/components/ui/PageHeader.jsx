import { motion } from 'framer-motion';

export default function PageHeader({ eyebrow, title, description }) {
  return (
    <div className="relative overflow-hidden bg-leaf-50/60 dark:bg-charcoal-800/60">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-citrus-400/20 blur-3xl" />
      <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow && <span className="section-label">{eyebrow}</span>}
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          {description && (
            <p className="mx-auto mt-4 max-w-xl text-ink/70 dark:text-cream/70">{description}</p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
