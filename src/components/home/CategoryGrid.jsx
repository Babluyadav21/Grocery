import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { scrollRevealProps } from '../../hooks/useScrollReveal';

export default function CategoryGrid() {
  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div {...scrollRevealProps()} className="mb-10 flex items-end justify-between">
        <div>
          <span className="section-label">Shop by category</span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Find what you need, fast</h2>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
        {categories.map((cat, i) => (
          <motion.div key={cat.id} {...scrollRevealProps(i * 0.06)}>
            <Link
              to={`/shop?category=${cat.id}`}
              className="card group flex flex-col items-center gap-3 px-4 py-6 text-center transition hover:-translate-y-1 hover:shadow-soft"
            >
              <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${cat.color}`}>
                {cat.emoji}
              </span>
              <span className="text-sm font-semibold">{cat.name}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
