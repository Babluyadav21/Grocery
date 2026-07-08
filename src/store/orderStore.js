import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: [], // { id, date, items, totals, address, payment, status }

      addOrder: (order) => {
        set({ orders: [order, ...get().orders] });
      },

      getOrderById: (id) => get().orders.find((o) => o.id === id),

      totalSpent: () => get().orders.reduce((sum, o) => sum + (o.totals?.total || 0), 0),
    }),
    { name: 'harvest-orders' }
  )
);
