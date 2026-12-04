import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);


export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (pizza) => {
    // Normalize each product to a stable identifier and numeric price before storing it.
    const normalizedPizza = {
      ...pizza,
      id: pizza.id ?? pizza.name,
      price: Number(pizza.price ?? 0),
      quantity: 1,
    };
    if (normalizedPizza.id == null) return;
    setCart((current) => {
      const existing = current.find((item) => item.id === normalizedPizza.id);
      if (existing) {
        return current.map((item) =>
          item.id === normalizedPizza.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, normalizedPizza];
    });
  };

  const increaseQuantity = (id) => {
    setCart((current) => current.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQuantity = (id) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
      .filter((item) => item.quantity > 0));
  };

  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  const total = useMemo(() => cart.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const value = { cart, total, cartCount, addToCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}


export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe utilizarse dentro de CartProvider");
  return context;
}
