// ===========================
// CART PAGE
// Shows all items in the shopping cart.
// Lets users update quantities, remove items, and checkout.
// ===========================

import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';
import EmptyCart from '../components/cart/EmptyCart';
import { getSubtotal, getTax, getTotal } from '../utils/helpers';

export default function Cart() {
  // Get cart data and functions from CartContext
  const { cart, clearCart } = useCart();

  // Calculate totals for the summary section
  const subtotal = getSubtotal(cart);
  const tax = getTax(cart);
  const total = getTotal(cart);

  // Handle checkout button
  function handleCheckout() {
    alert('🎉 Thank you for your order! (Checkout not implemented in demo)');
    clearCart(); // Clear the cart after "checkout"
  }

  // Handle clear cart button
  function handleClearCart() {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      clearCart();
    }
  }

  return (
    <div className="container cart-page">
      <h1>🛒 Shopping Cart</h1>

      {/* If cart is empty, show the empty cart component */}
      {cart.length === 0 ? (
        <EmptyCart />
      ) : (
        // Otherwise show the cart layout with items and summary
        <div className="cart-layout">
          {/* Left: List of cart items */}
          <div className="cart-items">
            <p style={{ color: '#888', marginBottom: '15px', fontSize: '14px' }}>
              {cart.length} item{cart.length !== 1 ? 's' : ''} in your cart
            </p>

            {/* Render each cart item */}
            {cart.map(item => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Right: Order summary + checkout */}
          <CartSummary
            subtotal={subtotal}
            tax={tax}
            total={total}
            onCheckout={handleCheckout}
            onClear={handleClearCart}
          />
        </div>
      )}
    </div>
  );
}
