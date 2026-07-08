import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_ITEMS = 8;

export const useRecentlyViewedStore = create(
  persist(
    (set, get) => ({
      ids: [],
      addView: (id) => {
        const ids = get().ids.filter((i) => i !== id);
        set({ ids: [id, ...ids].slice(0, MAX_ITEMS) });
      },
    }),
    { name: 'harvest-recently-viewed' }
  )
);
