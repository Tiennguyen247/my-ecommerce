// ===========================
// CONSTANTS
// Values that are used throughout the app
// ===========================

// API base URL for fake store products
export const API_URL = 'https://fakestoreapi.com/products';

// How many products to show per page
export const PRODUCTS_PER_PAGE = 8;

// Tax rate for cart calculation (10%)
export const TAX_RATE = 0.10;

// Categories from FakeStoreAPI (must match API values exactly)
export const CATEGORIES = [
  { value: '', label: 'All Categories' },
  { value: 'electronics', label: 'Electronics' },
  { value: "men's clothing", label: "Men's Clothing" },
  { value: "women's clothing", label: "Women's Clothing" },
  { value: 'jewelery', label: 'Jewelery' },
];

// Sort options for product list
export const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Name: A to Z' },
];

// LocalStorage key for cart data
export const CART_STORAGE_KEY = 'ecommerce_cart';

// LocalStorage key for wishlist
export const WISHLIST_STORAGE_KEY = 'ecommerce_wishlist';
