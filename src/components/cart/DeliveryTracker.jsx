import { motion } from 'framer-motion';
import { CheckCircle2, PackageCheck, Truck, Home } from 'lucide-react';

const STEPS = [
  { label: 'Order confirmed', icon: CheckCircle2 },
  { label: 'Packed', icon: PackageCheck },
  { label: 'Out for delivery', icon: Truck },
  { label: 'Delivered', icon: Home },
];

export default function DeliveryTracker({ activeStep = 1 }) {
  return (
    <div className="flex items-center justify-between">
      {STEPS.map((step, i) => {
        const Icon = step.icon;
        const done = i <= activeStep;
        return (
          <div key={step.label} className="flex flex-1 flex-col items-center text-center">
            <div className="flex w-full items-center">
              <div className={`h-0.5 flex-1 ${i === 0 ? 'invisible' : done ? 'bg-leaf-600 dark:bg-leaf-400' : 'bg-black/10 dark:bg-white/10'}`} />
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  done ? 'bg-leaf-600 text-cream dark:bg-leaf-500 dark:text-charcoal-900' : 'bg-black/10 dark:bg-white/10 text-ink/40 dark:text-cream/40'
                }`}
              >
                <Icon size={18} />
              </motion.div>
              <div className={`h-0.5 flex-1 ${i === STEPS.length - 1 ? 'invisible' : i < activeStep ? 'bg-leaf-600 dark:bg-leaf-400' : 'bg-black/10 dark:bg-white/10'}`} />
            </div>
            <p className={`mt-2 text-[11px] font-semibold sm:text-xs ${done ? 'text-ink dark:text-cream' : 'text-ink/40 dark:text-cream/40'}`}>
              {step.label}
            </p>
          </div>
        );
      })}
    </div>
  );
}
