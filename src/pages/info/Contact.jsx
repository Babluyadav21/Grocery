import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { scrollRevealProps } from '../../hooks/useScrollReveal';
import { useToast } from '../../context/ToastContext';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (!form.message.trim() || form.message.trim().length < 10) next.message = 'Message should be at least 10 characters';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    showToast("Message sent! We'll get back to you within 24 hours.", 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Contact us"
        title="We'd love to hear from you"
        description="Questions, feedback, or partnership ideas — send us a message and a real human will respond."
      />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr]">
          <motion.div {...scrollRevealProps()} className="space-y-4">
            {[
              { icon: Mail, title: 'Email', sub: 'support@harvestandco.example' },
              { icon: Phone, title: 'Phone', sub: '1-800-555-0199' },
              { icon: MapPin, title: 'Head office', sub: 'Connaught Place, New Delhi, India' },
            ].map(({ icon: Icon, title, sub }) => (
              <div key={title} className="card flex items-center gap-3 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
                  <Icon size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="text-xs text-ink/60 dark:text-cream/60">{sub}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form {...scrollRevealProps(0.1)} onSubmit={handleSubmit} className="card space-y-4 p-6 sm:p-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink/70 dark:text-cream/70">Your name</span>
                <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jordan Rivera" />
                {errors.name && <span className="mt-1 block text-xs font-medium text-tomato-500">{errors.name}</span>}
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink/70 dark:text-cream/70">Email</span>
                <input type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
                {errors.email && <span className="mt-1 block text-xs font-medium text-tomato-500">{errors.email}</span>}
              </label>
            </div>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink/70 dark:text-cream/70">Subject</span>
              <input className="input" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="How can we help?" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink/70 dark:text-cream/70">Message</span>
              <textarea rows={5} className="input resize-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us more..." />
              {errors.message && <span className="mt-1 block text-xs font-medium text-tomato-500">{errors.message}</span>}
            </label>
            <button type="submit" className="btn-primary w-full sm:w-auto">
              <Send size={16} /> Send message
            </button>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
