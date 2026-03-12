// ===========================
// HEADER COMPONENT
// The top navigation bar shown on every page.
// Shows the logo, nav links, and cart item count.
// ===========================

import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { getCartCount } from '../../utils/helpers';

export default function Header() {
  // Get cart data from CartContext
  const { cart } = useCart();

  // Count how many items are in the cart
  const cartCount = getCartCount(cart);

  return (
    <header>
      <div className="header-inner">
        {/* Logo / Brand Name */}
        <Link to="/" className="header-logo">
          🛍️ ShopReact
        </Link>

        {/* Navigation Links */}
        <nav>
          <ul className="header-nav">
            {/* NavLink automatically adds an "active" class when on that page */}
            <li>
              <NavLink to="/" end style={({ isActive }) => isActive ? { color: '#ff6600' } : {}}>
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/admin" style={({ isActive }) => isActive ? { color: '#ff6600' } : {}}>
                Admin
              </NavLink>
            </li>

            {/* Cart link with item count badge */}
            <li>
              <NavLink to="/cart" className="cart-link" style={({ isActive }) => isActive ? { color: '#ff6600' } : {}}>
                🛒 Cart
                {/* Only show the badge if cart has items */}
                {cartCount > 0 && (
                  <span className="cart-badge">{cartCount}</span>
                )}
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
