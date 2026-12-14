import { useState } from 'react';
import { STORAGE_KEYS } from './constants';
import { StoreContext } from './useStore';

export const StoreProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CART_COUNT);
    return saved ? Number(saved) : 0;
  });

  const updateCartCount = (newCount) => {
    setCartCount(newCount);
    localStorage.setItem(STORAGE_KEYS.CART_COUNT, String(newCount));
  };

  return (
    <StoreContext.Provider value={{ cartCount, updateCartCount }}>
      {children}
    </StoreContext.Provider>
  );
};