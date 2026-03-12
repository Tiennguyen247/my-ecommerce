// ===========================
// ADMIN STATS COMPONENT
// Shows summary statistics at the top of the Admin page.
// Props:
//   products - the list of all products
// ===========================

import { formatPrice } from '../../utils/helpers';

export default function AdminStats({ products }) {
  // Count how many products are in each category
  const categories = [...new Set(products.map(p => p.category))].length;

  // Calculate the average product price
  const avgPrice = products.length > 0
    ? products.reduce((sum, p) => sum + p.price, 0) / products.length
    : 0;

  // Find the most expensive product
  const maxPrice = products.length > 0
    ? Math.max(...products.map(p => p.price))
    : 0;

  return (
    <div className="admin-stats">
      {/* Stat 1: Total products */}
      <div className="stat-card">
        <div className="stat-card-icon">📦</div>
        <div className="stat-card-value">{products.length}</div>
        <div className="stat-card-label">Total Products</div>
      </div>

      {/* Stat 2: Number of categories */}
      <div className="stat-card">
        <div className="stat-card-icon">🏷️</div>
        <div className="stat-card-value">{categories}</div>
        <div className="stat-card-label">Categories</div>
      </div>

      {/* Stat 3: Average price */}
      <div className="stat-card">
        <div className="stat-card-icon">💰</div>
        <div className="stat-card-value">{formatPrice(avgPrice)}</div>
        <div className="stat-card-label">Avg. Price</div>
      </div>

      {/* Stat 4: Most expensive item */}
      <div className="stat-card">
        <div className="stat-card-icon">⭐</div>
        <div className="stat-card-value">{formatPrice(maxPrice)}</div>
        <div className="stat-card-label">Highest Price</div>
      </div>
    </div>
  );
}
