"use client";
import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Helper: identify unique item by id + options
  const getKey = (item) =>
    `${item.id}-${item.selectedColor || "default"}-${
      item.selectedSize || "default"
    }`;

  // Add or increase quantity
  const addToCart = (product) => {
    const key = getKey(product);

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => getKey(item) === key);
      const qty = Math.max(1, product.quantity || 1);

      if (existingItem) {
        return prevCart.map((item) =>
          getKey(item) === key
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: qty }];
      }
    });
  };

  // Decrease quantity or remove if it reaches 0
  const decreaseQuantity = (id) => {
    setCart(
      (prev) =>
        prev
          .map((item) =>
            item.id === id ? { ...item, quantity: item.quantity - 1 } : item
          )
          .filter((item) => item.quantity > 0) // Removes items only when quantity hits 0
    );
  };

  // Remove item completely
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Toggle cart panel
  const toggleCart = () => setIsOpen((prev) => !prev);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        decreaseQuantity,
        removeFromCart,
        isOpen,
        toggleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
