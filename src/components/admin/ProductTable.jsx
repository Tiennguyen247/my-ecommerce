// ===========================
// PRODUCT TABLE COMPONENT
// Shows all products in a table in the Admin panel.
// Props:
//   products - array of product objects
//   onEdit - function called when Edit button clicked
//   onDelete - function called when Delete button clicked
// ===========================

import { formatPrice, truncate } from '../../utils/helpers';

export default function ProductTable({ products, onEdit, onDelete }) {
  // If no products, show a message
  if (products.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
        <p>No products found.</p>
      </div>
    );
  }

  return (
    <div className="admin-table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* Render one row per product */}
          {products.map(product => (
            <tr key={product.id}>
              {/* Product thumbnail */}
              <td>
                <img
                  src={product.image}
                  alt={product.title}
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/50?text=?'; }}
                />
              </td>

              {/* Product name (truncated to 40 chars) */}
              <td title={product.title}>
                {truncate(product.title, 40)}
              </td>

              {/* Category */}
              <td>
                <span className="badge badge-primary">{product.category}</span>
              </td>

              {/* Price */}
              <td>{formatPrice(product.price)}</td>

              {/* Rating */}
              <td>
                {product.rating
                  ? `⭐ ${product.rating.rate} (${product.rating.count})`
                  : '-'
                }
              </td>

              {/* Action buttons */}
              <td>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {/* Edit button */}
                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => onEdit(product)}
                  >
                    ✏️ Edit
                  </button>

                  {/* Delete button */}
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => onDelete(product.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
