import { ToastContainer, toast, Bounce } from 'react-toastify';
import { createContext, useContext, useMemo, useState } from "react";

const CartContext = createContext();
import { initialProducts } from "../data/product";

export const CartProvider = ({ children }) => {
  const products = initialProducts;
  const [cart, setCart] = useState([]);

  // Add item into the cart
  const addToCart = (product) => {
    toast.success('Item Added to Cart', {
      position: "top-right",
      autoClose: 1000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingCart = prevCart.find((item) => item.id === product.id);
      if (existingCart) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove item into the cart
  const removeFromCart = (productId, removeAll = false) => {
    setCart((prevCart) => {
      toast.success('Item Remove from Cart', {
        position: "top-right",
        autoClose: 1000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
      const existingCart = prevCart.find((item) => item.id === productId);

      if (!existingCart) return prevCart;

      if (removeAll || existingCart.quantity === 1) {
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return prevCart.map((item) => item.id === productId
            ? { ...item, quantity: item.quantity - 1 }: item );
      }
    });
  };

  // Clear cart
  const clearCart = () => setCart([])

  // Count cart quantity numbers with (useMemo)
  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0),[cart])

  // Count total-price number with (useMemo)
  const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0),[cart])

  return (
    <div>
      <CartContext.Provider value={{ products, cart, addToCart, removeFromCart, clearCart, cartCount, cartTotal }}>
        {children}
      </CartContext.Provider>
    </div>
  );
};

export const useCart = () => useContext(CartContext);
