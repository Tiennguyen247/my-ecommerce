// ===========================
// EMPTY CART COMPONENT
// Shown when the shopping cart has no items.
// ===========================

import { Link } from 'react-router-dom';

export default function EmptyCart() {
  return (
    <div className="empty-cart">
      {/* Big cart emoji as icon */}
      <div className="empty-cart-icon">🛒</div>

      <h2>Your cart is empty</h2>
      <p>Looks like you haven't added anything to your cart yet.</p>

      {/* Link back to the home page to browse products */}
      <Link to="/" className="btn btn-primary" style={{ marginTop: '20px' }}>
        🛍️ Start Shopping
      </Link>
    </div>
  );
}
