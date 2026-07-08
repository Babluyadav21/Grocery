import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import PageHeader from '../../components/ui/PageHeader';
import { scrollRevealProps } from '../../hooks/useScrollReveal';
import { useToast } from '../../context/ToastContext';

const DEPARTMENTS = ['All', 'Engineering', 'Operations', 'Design', 'Customer Support'];

const JOBS = [
  { id: 1, title: 'Senior Frontend Engineer', dept: 'Engineering', location: 'Remote', type: 'Full-time' },
  { id: 2, title: 'Supply Chain Analyst', dept: 'Operations', location: 'Delhi, IN', type: 'Full-time' },
  { id: 3, title: 'Product Designer', dept: 'Design', location: 'Remote', type: 'Full-time' },
  { id: 4, title: 'Warehouse Shift Lead', dept: 'Operations', location: 'Mumbai, IN', type: 'Full-time' },
  { id: 5, title: 'Customer Support Specialist', dept: 'Customer Support', location: 'Remote', type: 'Part-time' },
  { id: 6, title: 'Backend Engineer (Logistics)', dept: 'Engineering', location: 'Bengaluru, IN', type: 'Full-time' },
];

const PERKS = [
  'Flexible remote-friendly work',
  'Free weekly grocery credit',
  'Health & wellness coverage',
  'Annual learning stipend',
];

export default function Careers() {
  const [dept, setDept] = useState('All');
  const { showToast } = useToast();
  const filtered = dept === 'All' ? JOBS : JOBS.filter((j) => j.dept === dept);

  const handleApply = (job) => {
    showToast(`Application started for ${job.title}`, 'success');
  };

  return (
    <div>
      <PageHeader
        eyebrow="Careers"
        title="Help us reimagine grocery shopping"
        description="We're a small team solving a big problem: getting genuinely fresh food to people, fast. Come build it with us."
      />

      <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {PERKS.map((perk) => (
            <div key={perk} className="card p-4 text-center text-sm font-medium">
              {perk}
            </div>
          ))}
        </motion.div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div {...scrollRevealProps()} className="mb-6 flex flex-wrap gap-2">
          {DEPARTMENTS.map((d) => (
            <button
              key={d}
              onClick={() => setDept(d)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                dept === d
                  ? 'bg-leaf-600 text-cream dark:bg-leaf-500 dark:text-charcoal-900'
                  : 'bg-black/5 dark:bg-white/5 text-ink/70 dark:text-cream/70 hover:bg-black/10 dark:hover:bg-white/10'
              }`}
            >
              {d}
            </button>
          ))}
        </motion.div>

        <div className="space-y-3">
          {filtered.map((job, i) => (
            <motion.div
              key={job.id}
              {...scrollRevealProps(i * 0.05)}
              className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-display font-semibold">{job.title}</h3>
                <div className="mt-1 flex flex-wrap gap-3 text-xs text-ink/60 dark:text-cream/60">
                  <span className="flex items-center gap-1"><Briefcase size={13} /> {job.dept}</span>
                  <span className="flex items-center gap-1"><MapPin size={13} /> {job.location}</span>
                  <span className="flex items-center gap-1"><Clock size={13} /> {job.type}</span>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => handleApply(job)}
                className="btn-secondary shrink-0 !px-4 !py-2 text-sm"
              >
                Apply now <ArrowRight size={14} />
              </motion.button>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-ink/60 dark:text-cream/60">
              No open roles in this department right now.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
