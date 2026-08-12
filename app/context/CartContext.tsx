"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { type Ebook, WHATSAPP_NUMBER } from "@/app/lib/ebooks";

export interface CartItem {
  ebook: Ebook;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (ebook: Ebook) => void;
  removeFromCart: (ebookId: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  toggleCart: () => void;
  totalItems: number;
  totalEUR: number;
  totalHTG: number;
  getWhatsAppCartUrl: () => string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = "isiimpact_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setCart(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load cart from localStorage", e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage on changes
  useEffect(() => {
    if (isInitialized) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cart));
      } catch (e) {
        console.error("Failed to save cart to localStorage", e);
      }
    }
  }, [cart, isInitialized]);

  const addToCart = (ebook: Ebook) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.ebook.id === ebook.id);
      if (existing) {
        return prev.map((item) =>
          item.ebook.id === ebook.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ebook, quantity: 1 }];
    });
    setIsCartOpen(true); // Open drawer automatically on add
  };

  const removeFromCart = (ebookId: number) => {
    setCart((prev) => prev.filter((item) => item.ebook.id !== ebookId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleCart = () => {
    setIsCartOpen((prev) => !prev);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalEUR = cart.reduce((acc, item) => acc + item.ebook.price * item.quantity, 0);
  const totalHTG = cart.reduce((acc, item) => acc + item.ebook.priceHTG * item.quantity, 0);

  const getWhatsAppCartUrl = () => {
    if (cart.length === 0) return "#";
    let messageText = `Bonjour ISI Impact, je souhaite commander les e-books suivants dans mon panier :\n\n`;
    cart.forEach((item, index) => {
      messageText += `${index + 1}. *${item.ebook.title}* (${item.ebook.priceHTG.toLocaleString()} HTG)\n`;
    });
    messageText += `\n*Total de la commande : ${totalHTG.toLocaleString()} HTG*\n\nPouvez-vous me confirmer les détails pour le paiement (MonCash / Unitransfer) ? Merci !`;

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(messageText)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        toggleCart,
        totalItems,
        totalEUR,
        totalHTG,
        getWhatsAppCartUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
