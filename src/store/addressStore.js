import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAddressStore = create(
  persist(
    (set, get) => ({
      addresses: [], // { id, label, fullName, phone, address, city, zip, isDefault }

      addAddress: (address) => {
        const id = `addr_${Date.now()}`;
        const addresses = get().addresses;
        const isDefault = addresses.length === 0 || address.isDefault;
        const next = isDefault
          ? addresses.map((a) => ({ ...a, isDefault: false }))
          : addresses;
        set({ addresses: [...next, { ...address, id, isDefault }] });
        return id;
      },

      removeAddress: (id) => set({ addresses: get().addresses.filter((a) => a.id !== id) }),

      setDefault: (id) =>
        set({ addresses: get().addresses.map((a) => ({ ...a, isDefault: a.id === id })) }),

      getDefault: () => get().addresses.find((a) => a.isDefault) || get().addresses[0] || null,
    }),
    { name: 'harvest-addresses' }
  )
);
