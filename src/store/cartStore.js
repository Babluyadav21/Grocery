import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const DELIVERY_FLAT_FEE = 3.99;
const FREE_DELIVERY_THRESHOLD = 50;

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [], // { id, name, price, image, unit, qty }
      coupon: null,
      isDrawerOpen: false,

      addItem: (product, qty = 1) => {
        const items = get().items;
        const existing = items.find((i) => i.id === product.id);
        if (existing) {
          set({
            items: items.map((i) =>
              i.id === product.id ? { ...i, qty: Math.min(i.qty + qty, product.stock ?? 99) } : i
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.images?.[0],
                unit: product.unit,
                stock: product.stock,
                qty,
              },
            ],
          });
        }
      },

      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

      updateQty: (id, qty) => {
        if (qty <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map((i) => (i.id === id ? { ...i, qty } : i)),
        });
      },

      clearCart: () => set({ items: [], coupon: null }),

      applyCoupon: (code) => {
        const upper = code.trim().toUpperCase();
        const validCoupons = {
          FRESH10: 0.1,
          HARVEST20: 0.2,
          WELCOME5: 0.05,
        };
        if (validCoupons[upper]) {
          set({ coupon: { code: upper, discount: validCoupons[upper] } });
          return { success: true, discount: validCoupons[upper] };
        }
        return { success: false };
      },

      removeCoupon: () => set({ coupon: null }),

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),
      toggleDrawer: () => set({ isDrawerOpen: !get().isDrawerOpen }),

      get totalItems() {
        return get().items.reduce((sum, i) => sum + i.qty, 0);
      },

      totals: () => {
        const items = get().items;
        const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
        const coupon = get().coupon;
        const discount = coupon ? subtotal * coupon.discount : 0;
        const afterDiscount = subtotal - discount;
        const delivery = items.length === 0 || afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FLAT_FEE;
        const total = afterDiscount + delivery;
        return { subtotal, discount, delivery, total, freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD };
      },
    }),
    { name: 'harvest-cart' }
  )
);
