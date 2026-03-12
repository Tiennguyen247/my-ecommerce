// ===========================
// PRODUCT DETAIL PAGE
// Shows full info about one product.
// The product ID comes from the URL: /product/123
// ===========================

import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProduct } from '../services/api';
import { useCart } from '../context/CartContext';
import { formatPrice, formatStars } from '../utils/helpers';
import Loading from '../components/common/Loading';
import Toast from '../components/common/Toast';

export default function ProductDetail() {
  // useParams reads the ":id" part from the URL
  const { id } = useParams();

  // useNavigate lets us redirect programmatically
  const navigate = useNavigate();

  // Get cart functions from context
  const { addToCart, toggleWishlist, wishlist } = useCart();

  // ---- STATE ----
  const [product, setProduct] = useState(null); // The product data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);  // Selected quantity
  const [toast, setToast] = useState(null);     // Notification message

  // Check if this product is in the wishlist
  const isWishlisted = product ? wishlist.includes(product.id) : false;

  // ---- FETCH PRODUCT ----
  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProduct(id);
        setProduct(data);
      } catch (err) {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]); // Re-fetch if the ID in the URL changes

  // ---- HANDLERS ----

  // Decrease quantity (minimum 1)
  function decreaseQty() {
    setQuantity(prev => Math.max(1, prev - 1));
  }

  // Increase quantity (maximum 99)
  function increaseQty() {
    setQuantity(prev => Math.min(99, prev + 1));
  }

  // Handle manual quantity input
  function handleQtyInput(e) {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value >= 1 && value <= 99) {
      setQuantity(value);
    }
  }

  // Add to cart and show a toast notification
  function handleAddToCart() {
    addToCart(product, quantity);
    setToast({ message: `✅ "${product.title.slice(0, 30)}..." added to cart!`, type: 'success' });
  }

  // ---- RENDER ----
  if (loading) return <Loading message="Loading product..." />;

  if (error) return (
    <div className="container" style={{ padding: '60px 20px', textAlign: 'center' }}>
      <p className="alert alert-error">{error}</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '20px' }}>
        ← Back to Products
      </Link>
    </div>
  );

  return (
    <div className="container">
      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Breadcrumb navigation */}
      <div className="breadcrumb" style={{ paddingTop: '25px' }}>
        <Link to="/">Home</Link>
        <span>›</span>
        <span>{product.category}</span>
        <span>›</span>
        <span style={{ color: '#333' }}>{product.title.slice(0, 30)}...</span>
      </div>

      {/* Product layout: image on left, info on right */}
      <div className="product-detail">
        {/* Left: Product Image */}
        <div className="product-detail-image">
          <img
            src={product.image}
            alt={product.title}
            onError={(e) => { e.target.src = 'https://via.placeholder.com/400x400?text=No+Image'; }}
          />
        </div>

        {/* Right: Product Info */}
        <div className="product-detail-info">
          {/* Category */}
          <p className="product-detail-category">{product.category}</p>

          {/* Title */}
          <h1 className="product-detail-title">{product.title}</h1>

          {/* Rating */}
          {product.rating && (
            <div className="product-detail-rating">
              <span className="stars">{formatStars(product.rating.rate)}</span>
              <span>{product.rating.rate} / 5</span>
              <span>({product.rating.count} reviews)</span>
            </div>
          )}

          {/* Price */}
          <p className="product-detail-price">{formatPrice(product.price)}</p>

          {/* Description */}
          <p className="product-detail-description">{product.description}</p>

          {/* Quantity Selector */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontWeight: '600', marginBottom: '8px' }}>
              Quantity:
            </label>
            <div className="quantity-selector">
              <button onClick={decreaseQty}>−</button>
              <input
                type="number"
                value={quantity}
                onChange={handleQtyInput}
                min="1"
                max="99"
              />
              <button onClick={increaseQty}>+</button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="product-detail-actions">
            {/* Add to Cart */}
            <button
              className="btn btn-primary"
              onClick={handleAddToCart}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              🛒 Add to Cart
            </button>

            {/* Wishlist */}
            <button
              className={`btn-wishlist ${isWishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              title={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              style={{ fontSize: '22px', padding: '10px 16px' }}
            >
              {isWishlisted ? '❤️' : '🤍'}
            </button>
          </div>

          {/* Back button */}
          <button
            className="btn btn-outline"
            onClick={() => navigate(-1)} // Go back to previous page
            style={{ marginTop: '15px' }}
          >
            ← Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
