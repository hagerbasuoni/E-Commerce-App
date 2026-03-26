import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // cart: { [id]: { product, quantity } }
  const [cart, setCart] = useState({});

  function addToCart(product, qty) {
    const quantityToAdd = Number(qty) || 0;
    if (quantityToAdd <= 0) return;

    setCart((prev) => {
      const existing = prev[product.id];
      const nextQty = (existing?.quantity || 0) + quantityToAdd;
      return { ...prev, [product.id]: { product, quantity: nextQty } };
    });
  }

  function increase(productId) {
    setCart((prev) => {
      const item = prev[productId];
      if (!item) return prev;
      return { ...prev, [productId]: { ...item, quantity: item.quantity + 1 } };
    });
  }

  function decrease(productId) {
    setCart((prev) => {
      const item = prev[productId];
      if (!item) return prev;
      const nextQty = item.quantity - 1;
      if (nextQty <= 0) {
        const { [productId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [productId]: { ...item, quantity: nextQty } };
    });
  }

  function remove(productId) {
    setCart((prev) => {
      const { [productId]: _, ...rest } = prev;
      return rest;
    });
  }

  const totalItems = useMemo(
    () => Object.values(cart).reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const value = {
    cart,
    addToCart,
    increase,
    decrease,
    remove,
    totalItems,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
