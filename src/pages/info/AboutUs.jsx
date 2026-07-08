import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Leaf, Users, Truck, HeartHandshake } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { scrollRevealProps } from '../../hooks/useScrollReveal';

const STATS = [
  { label: 'Local farm partners', value: '340+' },
  { label: 'Cities served', value: '28' },
  { label: 'Orders delivered', value: '2.1M+' },
  { label: 'Average delivery time', value: '58 min' },
];

const VALUES = [
  { icon: Leaf, title: 'Freshness first', desc: 'We source directly from farms and cut out unnecessary middle steps, so produce reaches you at its peak.' },
  { icon: Users, title: 'Community rooted', desc: 'Every partner farm is chosen for fair pricing and long-term relationships, not just the lowest bid.' },
  { icon: Truck, title: 'Speed with care', desc: 'Our local hubs mean shorter routes, less handling, and groceries that arrive the way they left the farm.' },
  { icon: HeartHandshake, title: 'Honest by default', desc: 'Clear pricing, real nutrition labels, and no dark patterns — just groceries done right.' },
];

export default function AboutUs() {
  return (
    <div>
      <PageHeader
        eyebrow="Our story"
        title="Groceries, grown with care"
        description="Harvest & Co. started with a simple idea: your weekly shop shouldn't mean a trade-off between fresh and fast. We built a delivery network around local farms so you never have to choose."
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="card p-5 text-center">
              <p className="font-display text-3xl font-bold text-leaf-700 dark:text-leaf-400">{stat.value}</p>
              <p className="mt-1 text-xs text-ink/60 dark:text-cream/60">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="mb-10 text-center">
          <span className="section-label">What we believe</span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">The values behind every basket</h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <motion.div key={v.title} {...scrollRevealProps(i * 0.08)} className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
                <v.icon size={20} />
              </span>
              <h3 className="mt-4 font-display font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm text-ink/60 dark:text-cream/60">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-leaf-700 dark:bg-charcoal-800 py-14 text-cream">
        <motion.div {...scrollRevealProps()} className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">Want to shop with us?</h2>
          <p className="mt-2 text-cream/80">Fresh groceries from local farms, delivered in under an hour.</p>
          <Link to="/shop" className="btn-accent mt-6 inline-flex">Start shopping</Link>
        </motion.div>
      </section>
    </div>
  );
}
