import { useState } from 'react';
import { motion } from 'framer-motion';
import { PackageX, Camera, MessageCircle, RefreshCcw, CheckCircle2 } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { scrollRevealProps } from '../../hooks/useScrollReveal';
import { useToast } from '../../context/ToastContext';

const STEPS = [
  { icon: PackageX, title: 'Spot an issue', desc: 'Item arrived damaged, spoiled, incorrect, or missing from your order.' },
  { icon: Camera, title: 'Snap a photo', desc: 'Take a quick photo of the item or your order confirmation, if possible.' },
  { icon: MessageCircle, title: 'Contact support', desc: 'Reach out within 24 hours of delivery with your order number.' },
  { icon: RefreshCcw, title: 'Refund or replace', desc: 'We\'ll issue a refund to your original payment method or send a replacement — your choice.' },
];

const POLICIES = [
  { title: 'Perishable items', detail: 'Fruits, vegetables, dairy, and meat can be reported within 24 hours of delivery for a full refund or replacement.' },
  { title: 'Pantry & packaged goods', detail: 'Unopened, unexpired pantry items can be returned within 7 days for a refund.' },
  { title: 'Incorrect or missing items', detail: 'Report incorrect or missing items within 24 hours and we\'ll resolve it at no extra cost.' },
  { title: 'Non-returnable items', detail: 'For food safety reasons, opened perishable items cannot be physically returned — only refunded or replaced after review.' },
];

export default function Returns() {
  const [orderId, setOrderId] = useState('');
  const [reason, setReason] = useState('Damaged item');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!orderId.trim()) {
      showToast('Please enter your order number', 'error');
      return;
    }
    showToast(`Return request submitted for order ${orderId}`, 'success');
    setOrderId('');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Returns & refunds"
        title="Not quite right? We'll make it right"
        description="Fresh groceries don't always travel perfectly. Here's how our return and refund process works."
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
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
          <span className="section-label">Policy details</span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">What's covered</h2>
        </motion.div>
        <div className="space-y-3">
          {POLICIES.map((p, i) => (
            <motion.div key={p.title} {...scrollRevealProps(i * 0.06)} className="card flex gap-3 p-5">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-leaf-600 dark:text-leaf-400" />
              <div>
                <p className="font-display font-semibold">{p.title}</p>
                <p className="mt-1 text-sm text-ink/60 dark:text-cream/60">{p.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="card p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold">Start a return request</h2>
          <p className="mt-1 text-sm text-ink/60 dark:text-cream/60">
            Fill in your details below and our support team will follow up by email.
          </p>
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink/70 dark:text-cream/70">Order number</span>
              <input
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="e.g. HC-482913"
                className="input"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink/70 dark:text-cream/70">Reason</span>
              <select value={reason} onChange={(e) => setReason(e.target.value)} className="input cursor-pointer">
                <option>Damaged item</option>
                <option>Spoiled or expired</option>
                <option>Missing item</option>
                <option>Wrong item delivered</option>
                <option>Other</option>
              </select>
            </label>
            <button type="submit" className="btn-primary w-full">Submit request</button>
          </form>
        </motion.div>
      </section>
    </div>
  );
}
