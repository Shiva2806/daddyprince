import React, { createContext, useContext, useState, ReactNode, useEffect } from "react";

// 1. Updated Interface: Added optional 'quantity' so we can pass it from ProductPage
export interface CartProduct {
  id: string;
  title: string;
  price: number; 
  image: string;
  handle?: string;
  quantity?: number; // Added this!
}

interface CartItem extends CartProduct {
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  addToCart: (product: CartProduct) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  totalItems: number;
  totalPrice: number;
  checkoutUrl: string;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [checkoutUrl, setCheckoutUrl] = useState("");

  // Load Cart from LocalStorage
  useEffect(() => {
    const savedCart = localStorage.getItem("daddyprince_cart");
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem("daddyprince_cart", JSON.stringify(items));
  }, [items]);

  // --- FIXED ADD TO CART LOGIC ---
  const addToCart = (product: CartProduct) => {
    const quantityToAdd = product.quantity || 1; // Default to 1 if not specified

    setItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      
      if (existing) {
        // If item exists, add the NEW quantity to the OLD quantity
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      
      // If item is new, use the quantity passed in
      return [...current, { ...product, quantity: quantityToAdd }];
    });
    setIsOpen(true);
  };
  // ------------------------------

  const removeFromCart = (productId: string) => {
    setItems((current) => current.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((current) =>
      current.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  
  const totalPrice = items.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        openCart,
        closeCart,
        toggleCart,
        totalItems,
        totalPrice,
        checkoutUrl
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