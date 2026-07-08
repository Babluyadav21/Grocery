import { motion } from 'framer-motion';
import { Clock, MapPin, Truck, Snowflake, ShieldCheck } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { scrollRevealProps } from '../../hooks/useScrollReveal';
import { formatCurrency } from '../../utils/format';

const ZONES = [
  { zone: 'Central & downtown', time: '30–45 min', fee: 'Free over $50' },
  { zone: 'Suburban areas', time: '45–60 min', fee: 'Free over $50' },
  { zone: 'Extended coverage', time: '60–90 min', fee: '$3.99 flat fee' },
];

const STEPS = [
  { icon: Clock, title: 'Order placed', desc: 'Your order is confirmed instantly and sent to the nearest fulfillment hub.' },
  { icon: Truck, title: 'Picked & packed', desc: 'Our team hand-picks fresh items and packs them in temperature-controlled totes.' },
  { icon: MapPin, title: 'Out for delivery', desc: 'A rider or driver picks up your order and heads straight to your address.' },
  { icon: ShieldCheck, title: 'Delivered fresh', desc: 'Your groceries arrive at your door, typically within the hour.' },
];

export default function DeliveryInfo() {
  return (
    <div>
      <PageHeader
        eyebrow="Delivery"
        title="Fast, fresh delivery — every time"
        description="Here's exactly how delivery works, what it costs, and what to expect based on where you live."
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="mb-10 text-center">
          <span className="section-label">How it works</span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">From order to doorstep</h2>
        </motion.div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div key={step.title} {...scrollRevealProps(i * 0.08)} className="card p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
                <step.icon size={22} />
              </span>
              <h3 className="mt-4 font-display font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-ink/60 dark:text-cream/60">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="mb-8 text-center">
          <span className="section-label">Coverage & fees</span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Delivery zones</h2>
        </motion.div>
        <motion.div {...scrollRevealProps()} className="card overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-leaf-50 dark:bg-charcoal-900/60 text-xs uppercase tracking-wide text-ink/50 dark:text-cream/50">
              <tr>
                <th className="px-5 py-3">Zone</th>
                <th className="px-5 py-3">Estimated time</th>
                <th className="px-5 py-3">Delivery fee</th>
              </tr>
            </thead>
            <tbody>
              {ZONES.map((z, i) => (
                <tr key={z.zone} className={i % 2 ? 'bg-black/[0.02] dark:bg-white/[0.02]' : ''}>
                  <td className="px-5 py-4 font-medium">{z.zone}</td>
                  <td className="px-5 py-4 text-ink/70 dark:text-cream/70">{z.time}</td>
                  <td className="px-5 py-4 text-ink/70 dark:text-cream/70">{z.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
        <p className="mt-3 text-center text-xs text-ink/50 dark:text-cream/50">
          Free delivery applies automatically to orders over {formatCurrency(50)} after discounts.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="card flex flex-col items-center gap-3 p-8 text-center sm:flex-row sm:text-left">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
            <Snowflake size={22} />
          </span>
          <div>
            <h3 className="font-display font-semibold">Cold chain guaranteed</h3>
            <p className="mt-1 text-sm text-ink/60 dark:text-cream/60">
              Chilled and frozen items travel in insulated totes with ice packs, keeping them fresh from our hub to your fridge.
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
