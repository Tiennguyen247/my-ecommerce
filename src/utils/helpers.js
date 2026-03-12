// ===========================
// HELPER FUNCTIONS
// Small reusable utility functions
// ===========================

import { CART_STORAGE_KEY, WISHLIST_STORAGE_KEY, TAX_RATE } from './constants';

// --- CART HELPERS ---

// Save the cart array to localStorage
export function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

// Load the cart array from localStorage
// Returns an empty array [] if no cart exists yet
export function loadCart() {
  const data = localStorage.getItem(CART_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Add a product to the cart (or increase quantity if already in cart)
export function addToCart(cart, product, quantity = 1) {
  const existing = cart.find(item => item.id === product.id);
  if (existing) {
    // Product already in cart → increase quantity
    return cart.map(item =>
      item.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  } else {
    // New product → add to cart
    return [...cart, { ...product, quantity }];
  }
}

// Remove a product from the cart completely
export function removeFromCart(cart, productId) {
  return cart.filter(item => item.id !== productId);
}

// Update quantity of a specific cart item
// If quantity <= 0, remove the item
export function updateCartQuantity(cart, productId, newQuantity) {
  if (newQuantity <= 0) {
    return removeFromCart(cart, productId);
  }
  return cart.map(item =>
    item.id === productId ? { ...item, quantity: newQuantity } : item
  );
}

// Count total number of items in the cart
export function getCartCount(cart) {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

// Calculate the subtotal (before tax)
export function getSubtotal(cart) {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Calculate tax amount
export function getTax(cart) {
  return getSubtotal(cart) * TAX_RATE;
}

// Calculate the final total (subtotal + tax)
export function getTotal(cart) {
  return getSubtotal(cart) + getTax(cart);
}

// --- WISHLIST HELPERS ---

// Load wishlist from localStorage
export function loadWishlist() {
  const data = localStorage.getItem(WISHLIST_STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

// Save wishlist to localStorage
export function saveWishlist(wishlist) {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
}

// Toggle a product in the wishlist
export function toggleWishlist(wishlist, productId) {
  const exists = wishlist.includes(productId);
  if (exists) {
    return wishlist.filter(id => id !== productId);
  } else {
    return [...wishlist, productId];
  }
}

// --- FORMATTING HELPERS ---

// Format a number as currency: 9.99 → "$9.99"
export function formatPrice(price) {
  return `$${Number(price).toFixed(2)}`;
}

// Format star rating: 4.5 → "★★★★☆"
export function formatStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// Truncate text to a max length
export function truncate(text, maxLength = 60) {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}
