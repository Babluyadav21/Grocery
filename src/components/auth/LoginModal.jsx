import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Mail, Lock, User as UserIcon, ShoppingBasket, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function LoginModal() {
  const { modalOpen, setModalOpen, login, continueAsGuest } = useAuth();
  const { showToast } = useToast();
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const close = () => {
    setModalOpen(false);
    setErrors({});
  };

  const validate = () => {
    const next = {};
    if (mode === 'signup' && !form.name.trim()) next.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address';
    if (form.password.length < 4) next.password = 'Password must be at least 4 characters';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const name = mode === 'signup' ? form.name.trim() : form.email.split('@')[0];
    login({ name, email: form.email });
    showToast(`Welcome${mode === 'signup' ? '' : ' back'}, ${name}!`, 'success');
    setForm({ name: '', email: '', password: '' });
  };

  const handleGuest = () => {
    continueAsGuest();
    showToast('Continuing as guest — you can create an account anytime at checkout.', 'info');
  };

  const handleForgotPassword = () => {
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      showToast('Enter your email above first, then tap "Forgot password?"', 'error');
      return;
    }
    showToast(`Password reset link sent to ${form.email}`, 'success');
  };

  return (
    <AnimatePresence>
      {modalOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[90] bg-charcoal-900/60 backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-[95] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="card relative w-full max-w-md overflow-hidden p-6 sm:p-8"
            >
              <button
                onClick={close}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
                aria-label="Close login"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col items-center text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf-600 text-cream dark:bg-leaf-500 dark:text-charcoal-900">
                  <ShoppingBasket size={22} />
                </span>
                <h2 className="mt-3 font-display text-2xl font-semibold">
                  {mode === 'login' ? 'Log in to continue' : 'Create your account'}
                </h2>
                <p className="mt-1 text-sm text-ink/60 dark:text-cream/60">
                  Please sign in before adding items or placing an order.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {mode === 'signup' && (
                  <div>
                    <div className="relative">
                      <UserIcon size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-cream/40" />
                      <input
                        className="input pl-9"
                        placeholder="Full name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    {errors.name && <p className="mt-1 text-xs font-medium text-tomato-500">{errors.name}</p>}
                  </div>
                )}

                <div>
                  <div className="relative">
                    <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-cream/40" />
                    <input
                      type="email"
                      className="input pl-9"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-xs font-medium text-tomato-500">{errors.email}</p>}
                </div>

                <div>
                  <div className="relative">
                    <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-cream/40" />
                    <input
                      type="password"
                      className="input pl-9"
                      placeholder="Password"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                  </div>
                  {errors.password && <p className="mt-1 text-xs font-medium text-tomato-500">{errors.password}</p>}
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="mt-1 text-xs font-semibold text-leaf-700 dark:text-leaf-400 underline underline-offset-4"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>

                <motion.button whileTap={{ scale: 0.97 }} type="submit" className="btn-primary w-full">
                  <LogIn size={16} /> {mode === 'login' ? 'Log in' : 'Sign up'}
                </motion.button>
              </form>

              <div className="mt-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
                <span className="text-xs text-ink/40 dark:text-cream/40">or</span>
                <span className="h-px flex-1 bg-black/10 dark:bg-white/10" />
              </div>
              <button
                onClick={handleGuest}
                className="btn-secondary mt-4 w-full"
              >
                Continue as guest
              </button>

              <p className="mt-5 text-center text-sm text-ink/60 dark:text-cream/60">
                {mode === 'login' ? (
                  <>
                    New to Harvest & Co.?{' '}
                    <button onClick={() => setMode('signup')} className="font-semibold text-leaf-700 dark:text-leaf-400 underline underline-offset-4">
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button onClick={() => setMode('login')} className="font-semibold text-leaf-700 dark:text-leaf-400 underline underline-offset-4">
                      Log in
                    </button>
                  </>
                )}
              </p>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
