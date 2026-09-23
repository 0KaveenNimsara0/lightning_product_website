import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product, FinishOption } from '../data/products';

export interface BagItem {
  id: string; // unique item id: productId-finishId
  product: Product;
  finish: FinishOption;
  quantity: number;
}

interface BagContextType {
  items: BagItem[];
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  toggleBag: () => void;
  addItem: (product: Product, finish: FinishOption, quantity?: number) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearBag: () => void;
  totalItems: number;
  subtotal: number;
}

const STORAGE_KEY = 'noctra_bag_v1';

const BagContext = createContext<BagContextType | undefined>(undefined);

export const BagProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState<BagItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          return parsed.filter(item => item && item.id && item.product && item.quantity > 0);
        }
      }
    } catch (e) {
      console.warn('Failed to parse saved bag items, resetting', e);
    }
    return [];
  });

  // Sync with local storage safely
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      console.warn('Failed to persist bag to localStorage', e);
    }
  }, [items]);

  const openBag = () => setIsOpen(true);
  const closeBag = () => setIsOpen(false);
  const toggleBag = () => setIsOpen(prev => !prev);

  const addItem = (product: Product, finish: FinishOption, quantity = 1) => {
    const itemId = `${product.id}-${finish.id}`;
    setItems(prevItems => {
      const existing = prevItems.find(item => item.id === itemId);
      if (existing) {
        return prevItems.map(item =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevItems, { id: itemId, product, finish, quantity }];
    });
    setIsOpen(true);
  };

  const removeItem = (itemId: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setItems(prevItems =>
      prevItems.map(item => (item.id === itemId ? { ...item, quantity } : item))
    );
  };

  const clearBag = () => {
    setItems([]);
  };

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <BagContext.Provider
      value={{
        items,
        isOpen,
        openBag,
        closeBag,
        toggleBag,
        addItem,
        removeItem,
        updateQuantity,
        clearBag,
        totalItems,
        subtotal,
      }}
    >
      {children}
    </BagContext.Provider>
  );
};

export const useBag = () => {
  const context = useContext(BagContext);
  if (!context) {
    throw new Error('useBag must be used within a BagProvider');
  }
  return context;
};
