import { Link } from 'react-router-dom';
import { ShoppingBasket, AtSign, Rss, MessageCircle } from 'lucide-react';
import Newsletter from '../home/Newsletter';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5 dark:border-white/5 bg-leaf-50/60 dark:bg-charcoal-800/60">
      <Newsletter />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-leaf-600 text-cream dark:bg-leaf-500 dark:text-charcoal-900">
                <ShoppingBasket size={18} />
              </span>
              <span className="font-display text-lg font-bold">Harvest & Co.</span>
            </Link>
            <p className="mt-3 text-sm text-ink/60 dark:text-cream/60">
              Farm-fresh groceries, delivered to your door within hours.
            </p>
            <div className="mt-4 flex gap-3">
              {[AtSign, Rss, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-paper dark:bg-charcoal-900 shadow-card text-ink/60 dark:text-cream/60 hover:text-leaf-600 dark:hover:text-leaf-400"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold">Shop</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink/60 dark:text-cream/60">
              <li><Link to="/shop" className="hover:text-leaf-600 dark:hover:text-leaf-400">All products</Link></li>
              <li><Link to="/wishlist" className="hover:text-leaf-600 dark:hover:text-leaf-400">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-leaf-600 dark:hover:text-leaf-400">Your basket</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink/60 dark:text-cream/60">
              <li><Link to="/about" className="hover:text-leaf-600 dark:hover:text-leaf-400">About us</Link></li>
              <li><Link to="/careers" className="hover:text-leaf-600 dark:hover:text-leaf-400">Careers</Link></li>
              <li><Link to="/sustainability" className="hover:text-leaf-600 dark:hover:text-leaf-400">Sustainability</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold">Support</h4>
            <ul className="mt-3 space-y-2 text-sm text-ink/60 dark:text-cream/60">
              <li><Link to="/help-center" className="hover:text-leaf-600 dark:hover:text-leaf-400">Help center</Link></li>
              <li><Link to="/delivery-info" className="hover:text-leaf-600 dark:hover:text-leaf-400">Delivery info</Link></li>
              <li><Link to="/returns" className="hover:text-leaf-600 dark:hover:text-leaf-400">Returns</Link></li>
              <li><Link to="/contact" className="hover:text-leaf-600 dark:hover:text-leaf-400">Contact us</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center gap-3 border-t border-black/5 dark:border-white/5 pt-6 text-center text-xs text-ink/50 dark:text-cream/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Harvest & Co. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/terms" className="hover:text-leaf-600 dark:hover:text-leaf-400">Terms of Service</Link>
            <Link to="/privacy" className="hover:text-leaf-600 dark:hover:text-leaf-400">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
