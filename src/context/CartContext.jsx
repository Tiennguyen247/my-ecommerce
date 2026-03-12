// ===========================
// CART CONTEXT
// This lets any component access the cart without passing props down manually.
// Think of it like a "global variable" for the cart.
// ===========================

import { createContext, useContext, useState } from 'react';
import {
  loadCart,
  saveCart,
  addToCart,
  removeFromCart,
  updateCartQuantity,
  loadWishlist,
  saveWishlist,
  toggleWishlist,
} from '../utils/helpers';

// Step 1: Create the context object
const CartContext = createContext(null);

// Step 2: Create the Provider component
// This wraps our whole app and provides cart data to all children
export function CartProvider({ children }) {
  // Load cart from localStorage when the app starts
  const [cart, setCart] = useState(() => loadCart());

  // Load wishlist from localStorage when the app starts
  const [wishlist, setWishlist] = useState(() => loadWishlist());

  // Add a product to the cart
  function handleAddToCart(product, quantity = 1) {
    const newCart = addToCart(cart, product, quantity);
    setCart(newCart);
    saveCart(newCart); // Persist to localStorage
  }

  // Remove a product from the cart
  function handleRemoveFromCart(productId) {
    const newCart = removeFromCart(cart, productId);
    setCart(newCart);
    saveCart(newCart);
  }

  // Update the quantity of a cart item
  function handleUpdateQuantity(productId, newQuantity) {
    const newCart = updateCartQuantity(cart, productId, newQuantity);
    setCart(newCart);
    saveCart(newCart);
  }

  // Clear the entire cart
  function handleClearCart() {
    setCart([]);
    saveCart([]);
  }

  // Toggle wishlist (add if not in list, remove if already there)
  function handleToggleWishlist(productId) {
    const newWishlist = toggleWishlist(wishlist, productId);
    setWishlist(newWishlist);
    saveWishlist(newWishlist);
  }

  // The value object — everything components can access from the cart
  const value = {
    cart,
    wishlist,
    addToCart: handleAddToCart,
    removeFromCart: handleRemoveFromCart,
    updateQuantity: handleUpdateQuantity,
    clearCart: handleClearCart,
    toggleWishlist: handleToggleWishlist,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Step 3: Custom hook for easy access
// Instead of importing CartContext everywhere, just import useCart
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return context;
}
