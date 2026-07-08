import { categories } from '../../data/categories';
import { formatCurrency } from '../../utils/format';

export default function ProductFilters({ filters, setFilters, maxPrice }) {
  const toggleCategory = (id) => {
    setFilters((f) => ({
      ...f,
      category: f.category === id ? null : id,
    }));
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-cream/50">
          Category
        </h3>
        <div className="mt-3 flex flex-col gap-1">
          <button
            onClick={() => setFilters((f) => ({ ...f, category: null }))}
            className={`rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
              !filters.category ? 'bg-leaf-600 text-cream dark:bg-leaf-500 dark:text-charcoal-900' : 'hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            All products
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => toggleCategory(cat.id)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                filters.category === cat.id
                  ? 'bg-leaf-600 text-cream dark:bg-leaf-500 dark:text-charcoal-900'
                  : 'hover:bg-black/5 dark:hover:bg-white/5'
              }`}
            >
              <span>{cat.emoji}</span> {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-cream/50">
          Price range
        </h3>
        <div className="mt-3">
          <input
            type="range"
            min={0}
            max={maxPrice}
            step={0.5}
            value={filters.price}
            onChange={(e) => setFilters((f) => ({ ...f, price: Number(e.target.value) }))}
            className="w-full accent-leaf-600"
          />
          <div className="mt-1 flex justify-between text-xs text-ink/60 dark:text-cream/60">
            <span>{formatCurrency(0)}</span>
            <span>Up to {formatCurrency(filters.price)}</span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink/50 dark:text-cream/50">
          Availability
        </h3>
        <label className="mt-3 flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))}
            className="h-4 w-4 rounded accent-leaf-600"
          />
          In stock only
        </label>
      </div>

      <button
        onClick={() =>
          setFilters({ category: null, price: maxPrice, inStockOnly: false, search: '' })
        }
        className="text-sm font-semibold text-leaf-700 dark:text-leaf-400 underline underline-offset-4"
      >
        Reset filters
      </button>
    </div>
  );
}
