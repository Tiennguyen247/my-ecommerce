// ===========================
// CART SUMMARY COMPONENT
// Shows the price breakdown and checkout button.
// Props:
//   subtotal - sum of all items
//   tax - calculated tax
//   total - final total
//   onCheckout - function when checkout button clicked
//   onClear - function when clear cart clicked
// ===========================

import { formatPrice } from '../../utils/helpers';
import { TAX_RATE } from '../../utils/constants';

export default function CartSummary({ subtotal, tax, total, onCheckout, onClear }) {
  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>

      {/* Price rows */}
      <div className="summary-row">
        <span>Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>

      <div className="summary-row">
        <span>Tax ({(TAX_RATE * 100).toFixed(0)}%)</span>
        <span>{formatPrice(tax)}</span>
      </div>

      <div className="summary-row">
        <span>Shipping</span>
        <span style={{ color: 'green' }}>Free 🎉</span>
      </div>

      {/* Total */}
      <div className="summary-row summary-total">
        <span>Total</span>
        <span>{formatPrice(total)}</span>
      </div>

      {/* Checkout button */}
      <button
        className="btn btn-primary btn-full"
        onClick={onCheckout}
        style={{ marginTop: '20px' }}
      >
        ✅ Proceed to Checkout
      </button>

      {/* Clear cart button */}
      <button
        className="btn btn-outline btn-full"
        onClick={onClear}
        style={{ marginTop: '10px' }}
      >
        🗑️ Clear Cart
      </button>
    </div>
  );
}
