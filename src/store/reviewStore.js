import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const EMPTY_REVIEWS = [];

export const useReviewStore = create(
  persist(
    (set, get) => ({
      reviewsByProduct: {}, // { [productId]: [{ id, name, rating, comment, date }] }

      addReview: (productId, review) => {
        const existing = get().reviewsByProduct[productId] || EMPTY_REVIEWS;
        const entry = { id: `rev_${Date.now()}`, date: new Date().toISOString(), ...review };
        set({
          reviewsByProduct: {
            ...get().reviewsByProduct,
            [productId]: [entry, ...existing],
          },
        });
      },

      getReviews: (productId) => get().reviewsByProduct[productId] || EMPTY_REVIEWS,

      getAverageRating: (productId, fallback) => {
        const reviews = get().reviewsByProduct[productId] || EMPTY_REVIEWS;
        if (reviews.length === 0) return fallback;
        const sum = reviews.reduce((s, r) => s + r.rating, 0);
        return sum / reviews.length;
      },
    }),
    { name: 'harvest-reviews' }
  )
);
