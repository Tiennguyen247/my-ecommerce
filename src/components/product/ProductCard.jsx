// ===========================
// PRODUCT CARD COMPONENT
// Shows a single product in the grid on the Home page.
// Props:
//   product - the product object from the API
// ===========================

import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatPrice, formatStars } from '../../utils/helpers';

export default function ProductCard({ product }) {
  // Get addToCart and wishlist functions from CartContext
  const { addToCart, toggleWishlist, wishlist } = useCart();

  // Check if this product is in the wishlist
  const isWishlisted = wishlist.includes(product.id);

  // When user clicks "Add to Cart"
  function handleAddToCart() {
    addToCart(product, 1); // Add 1 unit
  }

  // When user clicks the heart button
  function handleWishlist() {
    toggleWishlist(product.id);
  }

  return (
    <div className="product-card">
      {/* Product Image - clicking goes to detail page */}
      <Link to={`/product/${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="product-card-image"
          // Fallback image if the API image fails to load
          onError={(e) => { e.target.src = 'https://via.placeholder.com/200x200?text=No+Image'; }}
        />
      </Link>

      {/* Product Info */}
      <div className="product-card-body">
        {/* Category label */}
        <span className="product-card-category">{product.category}</span>

        {/* Title - clicking goes to detail page */}
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
          <h3 className="product-card-title">{product.title}</h3>
        </Link>

        {/* Star rating */}
        {product.rating && (
          <div className="product-card-rating">
            <span className="stars">{formatStars(product.rating.rate)}</span>
            <span style={{ color: '#999', fontSize: '12px' }}>
              ({product.rating.count})
            </span>
          </div>
        )}

        {/* Price */}
        <p className="product-card-price">{formatPrice(product.price)}</p>

        {/* Action buttons */}
        <div className="product-card-actions">
          {/* Add to Cart button */}
          <button
            className="btn btn-primary btn-sm"
            onClick={handleAddToCart}
            style={{ flex: 1 }}
          >
            🛒 Add to Cart
          </button>

          {/* Wishlist heart button */}
          <button
            className={`btn-wishlist ${isWishlisted ? 'active' : ''}`}
            onClick={handleWishlist}
            title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            {isWishlisted ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </div>
  );
}
