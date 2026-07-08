import { motion } from 'framer-motion';
import { Recycle, Sprout, Sun, Droplets, Bike, PackageCheck } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { scrollRevealProps } from '../../hooks/useScrollReveal';

const INITIATIVES = [
  { icon: Sprout, title: 'Regenerative farming', desc: 'Over 60% of our produce partners use regenerative practices that rebuild soil health season over season.' },
  { icon: Recycle, title: 'Reusable packaging', desc: 'Insulated delivery totes are picked up and reused, cutting single-use packaging from every order.' },
  { icon: Bike, title: 'Low-emission delivery', desc: 'E-bikes and electric vans handle most last-mile deliveries in our densest coverage zones.' },
  { icon: Droplets, title: 'Water-conscious sourcing', desc: 'We prioritize farms using drip irrigation and rainwater harvesting to reduce water waste.' },
  { icon: Sun, title: 'Solar-powered hubs', desc: 'Our three largest fulfillment hubs run partially on rooftop solar arrays.' },
  { icon: PackageCheck, title: 'Zero-waste goal', desc: 'We\'re targeting zero landfill waste across all fulfillment centers by working with local composting partners.' },
];

const GOALS = [
  { year: '2026', label: '50% deliveries by e-bike or EV', progress: 72 },
  { year: '2027', label: 'Zero single-use plastic packaging', progress: 48 },
  { year: '2028', label: 'Carbon-neutral fulfillment hubs', progress: 30 },
];

export default function Sustainability() {
  return (
    <div>
      <PageHeader
        eyebrow="Sustainability"
        title="Fresh food shouldn't cost the planet"
        description="From the farms we partner with to the totes on your doorstep, we're working to make grocery delivery lighter on the environment."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INITIATIVES.map((item, i) => (
            <motion.div key={item.title} {...scrollRevealProps(i * 0.07)} className="card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
                <item.icon size={20} />
              </span>
              <h3 className="mt-4 font-display font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-ink/60 dark:text-cream/60">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="mb-8 text-center">
          <span className="section-label">Our roadmap</span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Goals we're working toward</h2>
        </motion.div>
        <div className="space-y-5">
          {GOALS.map((goal, i) => (
            <motion.div key={goal.year} {...scrollRevealProps(i * 0.08)} className="card p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-display font-semibold">{goal.label}</span>
                <span className="text-ink/50 dark:text-cream/50">Target: {goal.year}</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${goal.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full bg-leaf-600 dark:bg-leaf-400"
                />
              </div>
              <p className="mt-1 text-right text-xs text-ink/50 dark:text-cream/50">{goal.progress}% complete</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
