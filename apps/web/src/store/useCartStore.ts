import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { Course } from '../types/course';

interface CartState {
  // State
  items: Course[];

  // Actions
  addToCart: (course: Course) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  isInCart: (courseId: string) => boolean;
  getCartTotal: () => number;
  getCartCount: () => number;
}

/**
 * Store for managing the shopping cart state, including adding,
 * removing, and clearing courses, with persistence.
 */
export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      // Initial State
      items: [],

      // Actions
      addToCart: (course) => {
        set((state) => {
          const isAlreadyInCart = state.items.some((item) => item.id === course.id);

          if (!isAlreadyInCart) {
            return { items: [...state.items, course] };
          }
          return state;
        });
      },

      removeFromCart: (courseId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== courseId),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      isInCart: (courseId) => {
        return get().items.some((item) => item.id === courseId);
      },

      getCartTotal: () => {
        return get().items.reduce((total, item) => total + item.price, 0);
      },

      getCartCount: () => {
        return get().items.length;
      },
    }),
    {
      name: 'education-website-cart-storage',
    }
  )
);

export default useCartStore;
