import { useCallback, useMemo } from 'react';

import { Course } from '../types';
import { useLocalStorage } from './useLocalStorage';

/**
 * Custom hook to manage the shopping cart state.
 * Uses useLocalStorage for persistence.
 */
export const useCart = () => {
  const [cartItems, setCartItems] = useLocalStorage<Course[]>(
    'shopping-cart',
    []
  );

  const addToCart = useCallback(
    (course: Course) => {
      setCartItems((prevItems) => {
        const exists = prevItems.find((item) => item.id === course.id);
        if (exists) return prevItems;
        return [...prevItems, course];
      });
    },
    [setCartItems]
  );

  const removeFromCart = useCallback(
    (courseId: string) => {
      setCartItems((prevItems) =>
        prevItems.filter((item) => item.id !== courseId)
      );
    },
    [setCartItems]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  const isInCart = useCallback(
    (courseId: string) => {
      return cartItems.some((item) => item.id === courseId);
    },
    [cartItems]
  );

  const cartTotal = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.price, 0);
  }, [cartItems]);

  const cartCount = cartItems.length;

  return {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    isInCart,
    cartTotal,
    cartCount,
  };
};
