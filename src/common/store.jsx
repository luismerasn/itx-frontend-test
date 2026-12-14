import { useState } from 'react';
import { STORAGE_KEYS } from './constants';
import { StoreContext } from './useStore';

export const StoreProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART_COUNT);
    return saved ? Number(saved) : 0;
  });

  const addToCartCount = (addedAmount = 1) => {
    setCartCount((prevCount) => {
      const nextCount = prevCount + addedAmount;
      localStorage.setItem(STORAGE_KEYS.CART_COUNT, String(nextCount));
      return nextCount;
    });
  };

  return (
    <StoreContext.Provider value={{ cartCount, addToCartCount }}>
      {children}
    </StoreContext.Provider>
  );
};