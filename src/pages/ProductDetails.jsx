import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingCart, ChevronRight, Truck, ShieldCheck, Undo2, MessageSquarePlus } from 'lucide-react';
import { getProductById, getRelatedProducts, products } from '../data/products';
import RatingStars from '../components/ui/RatingStars';
import StarRatingInput from '../components/ui/StarRatingInput';
import QuantitySelector from '../components/ui/QuantitySelector';
import ProductCard from '../components/product/ProductCard';
import { formatCurrency } from '../utils/format';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useRecentlyViewedStore } from '../store/recentlyViewedStore';
import { useReviewStore } from '../store/reviewStore';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';

const EMPTY_REVIEWS = [];

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProductById(id);
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState('description');

  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);
  const wished = useWishlistStore((s) => (product ? s.has(product.id) : false));
  const toggleWish = useWishlistStore((s) => s.toggle);
  const addView = useRecentlyViewedStore((s) => s.addView);
  const recentIds = useRecentlyViewedStore((s) => s.ids);
  const { showToast } = useToast();
  const { requireAuth, user } = useAuth();
  const reviews = useReviewStore((s) => (product ? s.getReviews(product.id) : EMPTY_REVIEWS));
  const addReview = useReviewStore((s) => s.addReview);
  const avgRating = useReviewStore((s) => (product ? s.getAverageRating(product.id, product.rating) : 0));
  const [reviewForm, setReviewForm] = useState({ rating: 0, comment: '' });

  useEffect(() => {
    if (product) {
      addView(product.id);
      setActiveImage(0);
      setQty(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <p className="font-display text-2xl font-semibold">Product not found</p>
        <Link to="/shop" className="btn-primary mt-6 inline-flex">Back to shop</Link>
      </div>
    );
  }

  const related = getRelatedProducts(product, 4);
  const frequentlyBought = products.filter((p) => p.id !== product.id).slice(0, 3);
  const recentlyViewed = recentIds
    .map((rid) => getProductById(rid))
    .filter((p) => p && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    requireAuth(() => {
      addItem(product, qty);
      showToast(`${qty} × ${product.name} added to cart`, 'success');
      openDrawer();
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-1 text-sm text-ink/50 dark:text-cream/50">
        <Link to="/" className="hover:text-leaf-600 dark:hover:text-leaf-400">Home</Link>
        <ChevronRight size={14} />
        <Link to="/shop" className="hover:text-leaf-600 dark:hover:text-leaf-400">Shop</Link>
        <ChevronRight size={14} />
        <span className="text-ink dark:text-cream">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="aspect-square overflow-hidden rounded-card bg-leaf-50 dark:bg-charcoal-800">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeImage}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={product.images[activeImage]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>
          <div className="mt-4 flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                  activeImage === i ? 'border-leaf-600 dark:border-leaf-400' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="section-label">{product.category}</span>
          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">{product.name}</h1>
          <p className="mt-1 text-sm text-ink/50 dark:text-cream/50">{product.unit}</p>
          <div className="mt-3">
            <RatingStars rating={avgRating} reviews={product.reviews + reviews.length} size={16} />
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="font-display text-3xl font-bold text-leaf-700 dark:text-leaf-400">
              {formatCurrency(product.price)}
            </span>
            {product.stock > 0 ? (
              <span className="rounded-tag bg-leaf-100 dark:bg-leaf-900/40 px-2.5 py-1 text-xs font-semibold text-leaf-700 dark:text-leaf-400">
                In stock ({product.stock} available)
              </span>
            ) : (
              <span className="rounded-tag bg-tomato-500/10 px-2.5 py-1 text-xs font-semibold text-tomato-500">
                Out of stock
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-ink/70 dark:text-cream/70">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <QuantitySelector qty={qty} onChange={setQty} max={product.stock} />
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={handleAdd}
              disabled={product.stock <= 0}
              className="btn-primary flex-1 min-w-[180px] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ShoppingCart size={18} /> Add to cart
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={() => {
                requireAuth(() => {
                  toggleWish(product.id);
                  showToast(wished ? 'Removed from wishlist' : 'Added to wishlist', 'info');
                });
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-black/10 dark:border-white/10 hover:border-tomato-500"
              aria-label="Toggle wishlist"
            >
              <Heart size={18} className={wished ? 'fill-tomato-500 text-tomato-500' : ''} />
            </motion.button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Truck, label: 'Free delivery', sub: 'On orders over $50' },
              { icon: ShieldCheck, label: 'Quality checked', sub: 'Fresh guarantee' },
              { icon: Undo2, label: 'Easy returns', sub: 'Within 24 hours' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="card flex items-center gap-3 p-3">
                <Icon size={20} className="shrink-0 text-leaf-600 dark:text-leaf-400" />
                <div>
                  <p className="text-xs font-semibold">{label}</p>
                  <p className="text-[11px] text-ink/50 dark:text-cream/50">{sub}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 border-b border-black/10 dark:border-white/10">
            <div className="flex gap-6">
              {['description', 'nutrition', 'reviews'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`relative pb-3 text-sm font-semibold capitalize transition ${
                    tab === t ? 'text-leaf-700 dark:text-leaf-400' : 'text-ink/50 dark:text-cream/50'
                  }`}
                >
                  {t === 'nutrition' ? 'Nutritional info' : t === 'reviews' ? `Reviews (${reviews.length})` : t}
                  {tab === t && (
                    <motion.span layoutId="tab-underline" className="absolute -bottom-px left-0 right-0 h-0.5 bg-leaf-600 dark:bg-leaf-400" />
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="py-5">
            {tab === 'description' ? (
              <p className="text-sm leading-relaxed text-ink/70 dark:text-cream/70">{product.description}</p>
            ) : tab === 'nutrition' ? (
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {Object.entries(product.nutrition).map(([key, value]) => (
                  <div key={key} className="rounded-xl bg-leaf-50 dark:bg-charcoal-800 p-3 text-center">
                    <dt className="text-[11px] uppercase tracking-wide text-ink/50 dark:text-cream/50">{key}</dt>
                    <dd className="mt-1 font-display text-lg font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="space-y-6">
                <div className="rounded-xl bg-leaf-50 dark:bg-charcoal-800 p-5">
                  <p className="mb-2 text-sm font-semibold">Leave a review</p>
                  <StarRatingInput
                    value={reviewForm.rating}
                    onChange={(rating) => setReviewForm((f) => ({ ...f, rating }))}
                  />
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                    placeholder="Share what you thought about this product..."
                    rows={3}
                    className="input mt-3 resize-none"
                  />
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      if (reviewForm.rating === 0) {
                        showToast('Please select a star rating', 'error');
                        return;
                      }
                      requireAuth(() => {
                        addReview(product.id, {
                          name: user?.name || 'Guest shopper',
                          rating: reviewForm.rating,
                          comment: reviewForm.comment.trim(),
                        });
                        setReviewForm({ rating: 0, comment: '' });
                        showToast('Thanks for your review!', 'success');
                      });
                    }}
                    className="btn-primary mt-3 !px-4 !py-2 text-sm"
                  >
                    <MessageSquarePlus size={15} /> Submit review
                  </motion.button>
                </div>

                {reviews.length === 0 ? (
                  <p className="text-sm text-ink/60 dark:text-cream/60">No reviews yet — be the first to share your thoughts.</p>
                ) : (
                  <ul className="space-y-4">
                    {reviews.map((r) => (
                      <li key={r.id} className="border-b border-black/5 dark:border-white/5 pb-4 last:border-0">
                        <div className="flex items-center justify-between">
                          <p className="font-semibold">{r.name}</p>
                          <span className="text-xs text-ink/40 dark:text-cream/40">
                            {new Date(r.date).toLocaleDateString()}
                          </span>
                        </div>
                        <RatingStars rating={r.rating} showValue={false} size={13} />
                        {r.comment && (
                          <p className="mt-2 text-sm text-ink/70 dark:text-cream/70">{r.comment}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {frequentlyBought.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 font-display text-2xl font-semibold">Frequently bought together</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {frequentlyBought.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 font-display text-2xl font-semibold">You might also like</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}

      {recentlyViewed.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-5 font-display text-2xl font-semibold">Recently viewed</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {recentlyViewed.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
