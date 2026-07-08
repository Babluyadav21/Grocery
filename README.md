# Harvest & Co. — Grocery Shopping Web App

A modern, production-ready grocery shopping storefront built with React, Tailwind CSS, and Framer Motion.

## Tech stack
- **React 19 + Vite** — app shell and build tooling
- **Tailwind CSS** — styling, with a custom grocery-themed design system (`tailwind.config.js`)
- **Framer Motion** — page transitions, staggered grids, drawer/modal animations, micro-interactions
- **React Router v6** — client-side routing
- **Zustand (with persist middleware)** — cart, wishlist, and recently-viewed state, all synced to `localStorage`
- **React Context** — theme (dark/light) and toast notifications
- **lucide-react** — icon set

## Getting started
```bash
npm install
npm run dev       # start the dev server
npm run build     # production build (outputs to dist/)
npm run preview   # preview the production build locally
```

## Project structure
```
src/
  components/
    layout/       Navbar, Footer
    home/         Hero, CategoryGrid, ProductCarousel, Testimonials, Newsletter
    product/      ProductCard, ProductFilters
    cart/         CartDrawer, DeliveryTracker
    ui/           RatingStars, QuantitySelector, Skeletons, PageTransition
  pages/          Landing, Shop, ProductDetails, Cart, Checkout, Wishlist, NotFound
  layouts/        MainLayout (navbar + footer + cart drawer + page transitions)
  context/        ThemeContext, ToastContext
  store/          cartStore, wishlistStore, recentlyViewedStore (Zustand)
  hooks/          useDebounce, useScrollReveal
  data/           products.js, categories.js (mock catalog)
  services/       productService.js (swap for real API calls later)
  utils/          formatting helpers
```

## Features implemented
- Landing page: hero, animated CTAs, categories, popular products carousel, testimonials, newsletter signup
- Catalog: search, category filters, price range, in-stock filter, sorting, loading skeletons, empty state
- Product details: image gallery, description/nutrition tabs, quantity selector, related products, frequently bought together, recently viewed
- Cart: add/remove/update quantity, coupon codes (`FRESH10`, `HARVEST20`, `WELCOME5`), free-delivery threshold, persisted to localStorage
- Checkout: shipping form + validation, payment method selection, order summary, animated order-confirmed state with a delivery tracker
- Wishlist with persistent storage
- Dark/light mode toggle (persisted)
- Toast notifications, animated cart drawer, staggered grid reveals, hover/tap micro-interactions

## Notes
- Product images are sourced dynamically from a placeholder image service (loremflickr) — swap `src/data/products.js` for real product photography and a real backend via `src/services/productService.js` when ready.
- Coupon codes and payment processing are simulated client-side for demo purposes; wire up a real payment gateway before going to production.
