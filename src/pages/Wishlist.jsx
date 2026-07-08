import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import { getProductById } from '../data/products';
import ProductCard from '../components/product/ProductCard';

export default function Wishlist() {
  const ids = useWishlistStore((s) => s.ids);
  const items = ids.map((id) => getProductById(id)).filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-semibold sm:text-4xl">Your wishlist</h1>
      <p className="mt-2 text-ink/60 dark:text-cream/60">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>

      {items.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-leaf-50 dark:bg-leaf-900/40 text-leaf-600 dark:text-leaf-400">
            <Heart size={36} />
          </div>
          <p className="font-display text-xl font-semibold">Nothing saved yet</p>
          <p className="text-ink/60 dark:text-cream/60">Tap the heart on any product to save it here.</p>
          <Link to="/shop" className="btn-primary mt-2">Explore products</Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
          {items.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
