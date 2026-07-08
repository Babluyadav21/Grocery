import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, Search as SearchIcon, PackageSearch } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/product/ProductCard';
import ProductFilters from '../components/product/ProductFilters';
import { ProductGridSkeleton } from '../components/ui/Skeletons';
import { useDebounce } from '../hooks/useDebounce';

const MAX_PRICE = Math.ceil(Math.max(...products.map((p) => p.price)));
const SORT_OPTIONS = [
  { value: 'popularity', label: 'Most popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest rated' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || null,
    price: MAX_PRICE,
    inStockOnly: false,
  });
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [sort, setSort] = useState('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const debouncedSearch = useDebounce(searchInput, 250);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, [filters, debouncedSearch, sort]);

  useEffect(() => {
    const params = {};
    if (filters.category) params.category = filters.category;
    if (debouncedSearch) params.search = debouncedSearch;
    setSearchParams(params, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.category, debouncedSearch]);

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (filters.category && p.category !== filters.category) return false;
      if (p.price > filters.price) return false;
      if (filters.inStockOnly && p.stock <= 0) return false;
      if (debouncedSearch && !p.name.toLowerCase().includes(debouncedSearch.toLowerCase())) return false;
      return true;
    });

    switch (sort) {
      case 'price-asc':
        result = result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result = result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result = result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result = result.sort((a, b) => b.popularity - a.popularity);
    }
    return result;
  }, [filters, debouncedSearch, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold sm:text-4xl">Shop all groceries</h1>
        <p className="mt-2 text-ink/60 dark:text-cream/60">
          {filtered.length} product{filtered.length !== 1 ? 's' : ''} available
        </p>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <SearchIcon size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-cream/40" />
          <input
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search groceries..."
            className="input pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="btn-secondary lg:hidden !px-4 !py-2 text-sm"
          >
            <SlidersHorizontal size={15} /> Filters
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="input w-auto cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <ProductFilters filters={filters} setFilters={setFilters} maxPrice={MAX_PRICE} />
        </aside>

        <div>
          {loading ? (
            <ProductGridSkeleton count={8} />
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-black/10 dark:border-white/10 py-20 text-center">
              <PackageSearch size={40} className="text-ink/30 dark:text-cream/30" />
              <p className="font-display text-lg font-semibold">No products found</p>
              <p className="text-sm text-ink/60 dark:text-cream/60">Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 xl:grid-cols-4">
              <AnimatePresence>
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-40 bg-charcoal-900/50 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed left-0 top-0 z-50 h-full w-80 max-w-[85%] overflow-y-auto bg-cream dark:bg-charcoal-900 p-6 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters">
                  <X size={20} />
                </button>
              </div>
              <ProductFilters filters={filters} setFilters={setFilters} maxPrice={MAX_PRICE} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
