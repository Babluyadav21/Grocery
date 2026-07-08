import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';
import ProductCarousel from '../components/home/ProductCarousel';
import Testimonials from '../components/home/Testimonials';

export default function Landing() {
  return (
    <div>
      <Hero />
      <CategoryGrid />
      <ProductCarousel />
      <Testimonials />
    </div>
  );
}
