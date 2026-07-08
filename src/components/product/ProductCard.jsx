import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import RatingStars from '../ui/RatingStars';
import { formatCurrency } from '../../utils/format';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';

export default function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wished = useWishlistStore((s) => s.has(product.id));
  const toggleWish = useWishlistStore((s) => s.toggle);
  const { showToast } = useToast();
  const { requireAuth } = useAuth();

  const outOfStock = product.stock <= 0;
  const lowStock = product.stock > 0 && product.stock <= 8;

  const handleAdd = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    requireAuth(() => {
      addItem(product, 1);
      showToast(`${product.name} added to cart`, 'success');
      openDrawer();
    });
  };

  const handleWish = (e) => {
    e.preventDefault();
    requireAuth(() => {
      toggleWish(product.id);
      showToast(wished ? `Removed from wishlist` : `Added to wishlist`, 'info');
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: (index % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="card relative flex h-full flex-col overflow-hidden">
        <div className="relative aspect-square overflow-hidden bg-leaf-50 dark:bg-charcoal-900">
          <motion.img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4 }}
          />
          <button
            onClick={handleWish}
            aria-label="Toggle wishlist"
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-paper/90 dark:bg-charcoal-800/90 shadow-card backdrop-blur transition hover:scale-110"
          >
            <Heart size={16} className={wished ? 'fill-tomato-500 text-tomato-500' : 'text-ink/50 dark:text-cream/60'} />
          </button>
          {lowStock && !outOfStock && (
            <span className="absolute left-3 top-3 rounded-tag bg-citrus-500 px-2 py-1 text-[11px] font-bold text-charcoal-900">
              Only {product.stock} left
            </span>
          )}
          {outOfStock && (
            <span className="absolute left-3 top-3 rounded-tag bg-tomato-500 px-2 py-1 text-[11px] font-bold text-cream">
              Out of stock
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-4">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-leaf-600 dark:text-leaf-400">
            {product.category}
          </span>
          <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink dark:text-cream line-clamp-2">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs text-ink/50 dark:text-cream/50">{product.unit}</p>
          <div className="mt-2">
            <RatingStars rating={product.rating} reviews={product.reviews} size={12} />
          </div>

          <div className="mt-auto flex items-center justify-between pt-3">
            <span className="price-tag">{formatCurrency(product.price)}</span>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleAdd}
              disabled={outOfStock}
              aria-label="Add to cart"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-600 text-cream shadow-soft transition hover:bg-leaf-700 disabled:cursor-not-allowed disabled:bg-black/10 disabled:text-ink/30 dark:bg-leaf-500 dark:hover:bg-leaf-400 dark:text-charcoal-900"
            >
              <ShoppingCart size={16} />
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
