"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type CartLine = {
  productId: string;
  slug: string;
  title: string;
  imageUrl: string;
  unitPrice: number;
  compareAtPrice?: number;
  size?: string;
  qty: number;
};

type CartState = {
  items: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
  addItem: (line: Omit<CartLine, "qty"> & { qty?: number }) => void;
  removeItem: (productId: string, size?: string) => void;
  updateQty: (productId: string, qty: number, size?: string) => void;
  clear: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const sameLine = (a: CartLine, productId: string, size?: string) =>
  a.productId === productId && (a.size ?? "") === (size ?? "");

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      hydrated: false,
      addItem: (line) =>
        set((state) => {
          const qty = line.qty ?? 1;
          const existing = state.items.find((i) =>
            sameLine(i, line.productId, line.size)
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                sameLine(i, line.productId, line.size)
                  ? { ...i, qty: i.qty + qty }
                  : i
              ),
              isOpen: true,
            };
          }
          return {
            items: [...state.items, { ...line, qty }],
            isOpen: true,
          };
        }),
      removeItem: (productId, size) =>
        set((state) => ({
          items: state.items.filter((i) => !sameLine(i, productId, size)),
        })),
      updateQty: (productId, qty, size) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              sameLine(i, productId, size) ? { ...i, qty: Math.max(0, qty) } : i
            )
            .filter((i) => i.qty > 0),
        })),
      clear: () => set({ items: [] }),
      openDrawer: () => set({ isOpen: true }),
      closeDrawer: () => set({ isOpen: false }),
    }),
    {
      name: "mercan-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true;
      },
    }
  )
);

export const selectSubtotal = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

export const selectItemCount = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.qty, 0);
