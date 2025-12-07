import React, { useEffect } from "react";
import { createContext, useState, useContext } from "react";
import toast from "react-hot-toast";
const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(()=>{
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : []
  });

  useEffect(() => {
    localStorage.setItem("cart",JSON.stringify(cart))
  }, [cart])
  
 
  const addToCart = (product) => {
  setCart((prev) => {
    const existing = prev.find((item) => item.id === product.id);

    if (existing) {
      toast("Item already in cart", { icon: "⚠️", style: { color: "#000" } });
      return prev;
    } else {
      toast.success("Item added");
      return [...prev, { ...product, qty: 1 }];
    }
  });
};

 


  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

 const updateQty = (id, qty) => {
  setCart((prev) =>
    prev.map((item) => (item.id === id ? { ...item, qty } : item))
  );
};

const total = cart.reduce((sum, item) => sum + item.qty * item.price, 0)


  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart , updateQty, total, setCart}}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
