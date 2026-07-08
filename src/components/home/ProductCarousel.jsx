import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '../../data/products';
import ProductCard from '../product/ProductCard';
import { scrollRevealProps } from '../../hooks/useScrollReveal';

export default function ProductCarousel() {
  const scrollRef = useRef(null);
  const popular = [...products].sort((a, b) => b.popularity - a.popularity).slice(0, 8);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <motion.div {...scrollRevealProps()} className="mb-8 flex items-end justify-between">
        <div>
          <span className="section-label">Trending this week</span>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Popular products</h2>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button
            onClick={() => scroll(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => scroll(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>

      <div ref={scrollRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {popular.map((product, i) => (
          <div key={product.id} className="w-[220px] shrink-0 snap-start sm:w-[250px]">
            <ProductCard product={product} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
