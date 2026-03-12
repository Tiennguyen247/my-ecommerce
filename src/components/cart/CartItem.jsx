// ===========================
// CART ITEM COMPONENT
// Displays one row in the shopping cart.
// Props:
//   item - cart item object (includes product info + quantity)
//   onUpdateQuantity - function to change quantity
//   onRemove - function to remove this item from cart
// ===========================

import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/helpers';

export default function CartItem({ item }) {
  // Get cart functions from context
  const { updateQuantity, removeFromCart } = useCart();

  // Calculate the line total (price × quantity)
  const lineTotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      {/* Product image */}
      <img
        src={item.image}
        alt={item.title}
        className="cart-item-image"
        onError={(e) => { e.target.src = 'https://via.placeholder.com/90x90?text=?'; }}
      />

      {/* Product info */}
      <div className="cart-item-info">
        <p className="cart-item-title">{item.title}</p>
        <p className="cart-item-price">
          {formatPrice(item.price)} each
        </p>

        {/* Quantity controls + remove button */}
        <div className="cart-item-controls">
          {/* Quantity selector */}
          <div className="cart-item-qty">
            {/* Decrease quantity */}
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
              −
            </button>
            <span>{item.quantity}</span>
            {/* Increase quantity */}
            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
              +
            </button>
          </div>

          {/* Remove button */}
          <button
            className="btn btn-danger btn-sm"
            onClick={() => removeFromCart(item.id)}
          >
            🗑️ Remove
          </button>
        </div>
      </div>

      {/* Line total */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <strong style={{ fontSize: '16px', color: '#ff6600' }}>
          {formatPrice(lineTotal)}
        </strong>
      </div>
    </div>
  );
}
