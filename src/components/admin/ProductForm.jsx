// ===========================
// PRODUCT FORM COMPONENT
// A modal form for adding or editing a product in the Admin panel.
// Props:
//   initialData - if editing, the existing product data (null for new product)
//   onSubmit - function to call when form is submitted
//   onClose - function to close the modal
//   loading - show loading state while saving
// ===========================

import { useState } from 'react';
import { validateProductForm, isFormValid } from '../../utils/validators';
import { CATEGORIES } from '../../utils/constants';

// Default empty form values
const EMPTY_FORM = {
  title: '',
  price: '',
  description: '',
  category: '',
  image: '',
};

export default function ProductForm({ initialData = null, onSubmit, onClose, loading = false }) {
  // If editing, pre-fill with existing data. If adding, use empty form.
  const [formData, setFormData] = useState(initialData || EMPTY_FORM);

  // Validation error messages
  const [errors, setErrors] = useState({});

  // Handle any input change (works for all fields)
  function handleChange(e) {
    const { name, value } = e.target;
    // Update the specific field while keeping all other fields the same
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear the error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault(); // Prevent page refresh

    // Validate the form
    const validationErrors = validateProductForm(formData);

    if (!isFormValid(validationErrors)) {
      // Show errors if validation fails
      setErrors(validationErrors);
      return;
    }

    // Pass data to the parent (Admin page)
    onSubmit({
      ...formData,
      price: parseFloat(formData.price), // Convert price string to number
    });
  }

  const isEditing = Boolean(initialData);

  return (
    // Modal overlay - clicking outside closes the modal
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        {/* Close button */}
        <button className="modal-close" onClick={onClose}>×</button>

        <h2>{isEditing ? '✏️ Edit Product' : '➕ Add New Product'}</h2>

        <form onSubmit={handleSubmit}>
          {/* Product Name */}
          <div className="form-group">
            <label htmlFor="title">Product Name *</label>
            <input
              id="title"
              name="title"
              type="text"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter product name"
            />
            {errors.title && <p className="form-error">{errors.title}</p>}
          </div>

          {/* Price */}
          <div className="form-group">
            <label htmlFor="price">Price ($) *</label>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g. 29.99"
            />
            {errors.price && <p className="form-error">{errors.price}</p>}
          </div>

          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="">-- Select a category --</option>
              {/* Skip the "All Categories" option (value = '') */}
              {CATEGORIES.filter(c => c.value !== '').map(cat => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            {errors.category && <p className="form-error">{errors.category}</p>}
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the product..."
              rows={3}
            />
            {errors.description && <p className="form-error">{errors.description}</p>}
          </div>

          {/* Image URL */}
          <div className="form-group">
            <label htmlFor="image">Image URL *</label>
            <input
              id="image"
              name="image"
              type="text"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
            {errors.image && <p className="form-error">{errors.image}</p>}
          </div>

          {/* Form action buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEditing ? '💾 Save Changes' : '➕ Add Product')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
