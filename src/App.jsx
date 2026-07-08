import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Landing from './pages/Landing';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import Account from './pages/Account';
import NotFound from './pages/NotFound';
import AboutUs from './pages/info/AboutUs';
import Careers from './pages/info/Careers';
import Sustainability from './pages/info/Sustainability';
import HelpCenter from './pages/info/HelpCenter';
import DeliveryInfo from './pages/info/DeliveryInfo';
import Returns from './pages/info/Returns';
import Contact from './pages/info/Contact';
import Terms from './pages/info/Terms';
import Privacy from './pages/info/Privacy';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/account" element={<Account />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/sustainability" element={<Sustainability />} />
        <Route path="/help-center" element={<HelpCenter />} />
        <Route path="/delivery-info" element={<DeliveryInfo />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
