import { persistentAtom } from '@nanostores/persistent';
import { computed } from 'nanostores';

import type { Course } from '../types/course';

export const cartItems = persistentAtom<Course[]>('cart-items', [], {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export const cartTotal = computed(cartItems, (items) => 
  items.reduce((total, item) => total + item.price, 0)
);

export const cartCount = computed(cartItems, (items) => items.length);

export const addToCart = (course: Course) => {
  const currentItems = cartItems.get();
  if (!currentItems.some(item => item.id === course.id)) {
    cartItems.set([...currentItems, course]);
  }
};

export const removeFromCart = (courseId: string) => {
  cartItems.set(cartItems.get().filter(item => item.id !== courseId));
};

export const clearCart = () => {
  cartItems.set([]);
};

export const isInCart = (courseId: string) => {
  return cartItems.get().some(item => item.id === courseId);
};
