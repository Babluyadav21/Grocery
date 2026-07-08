import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBasket, Search, Heart, Sun, Moon, Menu, X, User, LogOut, Clock, PackageSearch, UserCircle } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { products } from '../../data/products';
import { useDebounce } from '../../hooks/useDebounce';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/wishlist', label: 'Wishlist' },
];

const RECENT_SEARCH_KEY = 'harvest-recent-searches';
const MAX_RECENT = 5;

function getRecentSearches() {
  try {
    return JSON.parse(localStorage.getItem(RECENT_SEARCH_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveRecentSearch(term) {
  if (!term.trim()) return;
  const existing = getRecentSearches().filter((t) => t.toLowerCase() !== term.toLowerCase());
  const next = [term, ...existing].slice(0, MAX_RECENT);
  localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(next));
  return next;
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState(getRecentSearches);
  const searchBoxRef = useRef(null);
  const navigate = useNavigate();
  const items = useCartStore((s) => s.items);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wishCount = useWishlistStore((s) => s.ids.length);
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, isGuest, requireAuth, logout } = useAuth();
  const { showToast } = useToast();
  const [accountOpen, setAccountOpen] = useState(false);
  const cartCount = items.reduce((sum, i) => sum + i.qty, 0);
  const debouncedQuery = useDebounce(query, 150);

  const matches = useMemo(() => {
    if (!debouncedQuery.trim()) return [];
    const q = debouncedQuery.toLowerCase();
    return products.filter((p) => p.name.toLowerCase().includes(q)).slice(0, 5);
  }, [debouncedQuery]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target)) {
        setSuggestionsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAccountClick = () => {
    if (isAuthenticated) {
      setAccountOpen((v) => !v);
    } else {
      requireAuth(() => {});
    }
  };

  const handleLogout = () => {
    logout();
    setAccountOpen(false);
    showToast('Logged out', 'info');
  };

  const runSearch = (term) => {
    setRecentSearches(saveRecentSearch(term));
    navigate(`/shop?search=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setSuggestionsOpen(false);
    setQuery('');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    runSearch(query);
  };

  const initial = user?.name?.[0]?.toUpperCase() || (isGuest ? 'G' : 'U');

  const SuggestionsPanel = ({ mobile = false }) => (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.15 }}
      className={`${mobile ? 'mt-2' : 'absolute left-0 right-0 top-12'} z-40 overflow-hidden rounded-xl border border-black/5 dark:border-white/5 bg-paper dark:bg-charcoal-800 shadow-card`}
    >
      {query.trim() ? (
        matches.length > 0 ? (
          <ul className="max-h-80 overflow-y-auto py-1">
            {matches.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => {
                    saveRecentSearch(p.name);
                    setSearchOpen(false);
                    setSuggestionsOpen(false);
                    setQuery('');
                    navigate(`/product/${p.id}`);
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-black/5 dark:hover:bg-white/5"
                >
                  <img src={p.images[0]} alt="" className="h-9 w-9 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-ink/50 dark:text-cream/50 capitalize">{p.category}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
            <PackageSearch size={20} className="text-ink/30 dark:text-cream/30" />
            <p className="text-sm text-ink/50 dark:text-cream/50">No matches for "{query}"</p>
          </div>
        )
      ) : recentSearches.length > 0 ? (
        <div className="py-1">
          <p className="px-4 pt-2 text-[11px] font-semibold uppercase tracking-wide text-ink/40 dark:text-cream/40">
            Recent searches
          </p>
          {recentSearches.map((term) => (
            <button
              key={term}
              onClick={() => runSearch(term)}
              className="flex w-full items-center gap-3 px-4 py-2 text-left text-sm hover:bg-black/5 dark:hover:bg-white/5"
            >
              <Clock size={14} className="text-ink/40 dark:text-cream/40" /> {term}
            </button>
          ))}
        </div>
      ) : (
        <p className="px-4 py-5 text-center text-sm text-ink/50 dark:text-cream/50">Start typing to search groceries</p>
      )}
    </motion.div>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-black/5 dark:border-white/5 bg-cream/90 dark:bg-charcoal-900/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <motion.span
            whileHover={{ rotate: -8 }}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-600 text-cream dark:bg-leaf-500 dark:text-charcoal-900"
          >
            <ShoppingBasket size={18} />
          </motion.span>
          <span className="hidden md:inline font-display text-lg font-bold tracking-tight">
  Harvest
</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'text-leaf-700 dark:text-leaf-400' : 'text-ink/70 dark:text-cream/70 hover:text-ink dark:hover:text-cream'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <form onSubmit={handleSearch} className="hidden lg:block" ref={searchBoxRef}>
            <div className="relative">
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-cream/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSuggestionsOpen(true)}
                placeholder="Search groceries..."
                className="input w-64 pl-9"
              />
              <AnimatePresence>{suggestionsOpen && <SuggestionsPanel />}</AnimatePresence>
            </div>
          </form>
          <button
            onClick={() => setSearchOpen((v) => !v)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Toggle dark mode"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <div className="relative">
            <button
              onClick={handleAccountClick}
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
              aria-label={isAuthenticated ? 'Account menu' : 'Log in'}
            >
              {isAuthenticated ? (
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-leaf-600 text-xs font-bold text-cream dark:bg-leaf-500 dark:text-charcoal-900">
                  {initial}
                </span>
              ) : (
                <User size={18} />
              )}
            </button>
            <AnimatePresence>
              {accountOpen && isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-12 w-52 rounded-xl border border-black/5 dark:border-white/5 bg-paper dark:bg-charcoal-800 p-2 shadow-card"
                >
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-semibold">{user?.name || 'Guest shopper'}</p>
                    <p className="truncate text-xs text-ink/50 dark:text-cream/50">
                      {user?.email || 'Browsing as guest'}
                    </p>
                  </div>
                  {user && (
                    <Link
                      to="/account"
                      onClick={() => setAccountOpen(false)}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-black/5 dark:hover:bg-white/5"
                    >
                      <UserCircle size={15} /> My account
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium text-tomato-500 hover:bg-tomato-500/10"
                  >
                    <LogOut size={15} /> {user ? 'Log out' : 'End guest session'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Link
            to="/wishlist"
            className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Wishlist"
          >
            <Heart size={18} />
            {wishCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-tomato-500 text-[10px] font-bold text-white">
                {wishCount}
              </span>
            )}
          </Link>
          <button
            onClick={openDrawer}
            className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Open cart"
          >
            <ShoppingBasket size={18} />
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-leaf-600 text-[10px] font-bold text-cream dark:bg-citrus-500 dark:text-charcoal-900"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden px-4 pb-3"
          >
            <form onSubmit={handleSearch}>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search groceries..."
                className="input"
              />
            </form>
            <SuggestionsPanel mobile />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-black/5 dark:border-white/5 px-4 py-2"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5"
              >
                {link.label}
              </NavLink>
            ))}
            {user && (
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/5"
              >
                My account
              </Link>
            )}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
