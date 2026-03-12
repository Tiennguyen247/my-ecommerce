// ===========================
// ADMIN PAGE
// Admin dashboard for managing products.
// Features: View all products, Add new product, Edit product, Delete product
// ===========================

import { useState, useEffect } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';
import AdminStats from '../components/admin/AdminStats';
import ProductTable from '../components/admin/ProductTable';
import ProductForm from '../components/admin/ProductForm';
import Loading from '../components/common/Loading';

export default function Admin() {
  // ---- STATE ----
  const [products, setProducts] = useState([]);     // All products from API
  const [loading, setLoading] = useState(true);     // Loading state for initial fetch
  const [saving, setSaving] = useState(false);      // Loading state while saving a form
  const [error, setError] = useState(null);         // Error message
  const [successMsg, setSuccessMsg] = useState(''); // Success message after action

  // Form modal state
  const [showForm, setShowForm] = useState(false);  // Is the modal open?
  const [editingProduct, setEditingProduct] = useState(null); // Product being edited (null = adding new)

  // Search state for admin table
  const [adminSearch, setAdminSearch] = useState('');

  // ---- FETCH PRODUCTS ON LOAD ----
  useEffect(() => {
    fetchAllProducts();
  }, []);

  async function fetchAllProducts() {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError('Failed to load products.');
    } finally {
      setLoading(false);
    }
  }

  // ---- SHOW SUCCESS MESSAGE ----
  function showSuccess(message) {
    setSuccessMsg(message);
    // Auto-clear after 3 seconds
    setTimeout(() => setSuccessMsg(''), 3000);
  }

  // ---- OPEN FORM FOR ADDING ----
  function handleAddClick() {
    setEditingProduct(null); // No existing product = add new
    setShowForm(true);
  }

  // ---- OPEN FORM FOR EDITING ----
  function handleEditClick(product) {
    setEditingProduct(product); // Pass product data to pre-fill form
    setShowForm(true);
  }

  // ---- CLOSE FORM ----
  function handleCloseForm() {
    setShowForm(false);
    setEditingProduct(null);
  }

  // ---- SUBMIT FORM (Add or Edit) ----
  async function handleFormSubmit(formData) {
    try {
      setSaving(true);

      if (editingProduct) {
        // === EDIT existing product ===
        const updated = await updateProduct(editingProduct.id, formData);

        // Update the product in our local state (so UI updates instantly)
        // FakeStoreAPI returns the updated data but doesn't actually save it
        setProducts(prev =>
          prev.map(p =>
            p.id === editingProduct.id
              ? { ...p, ...formData } // Merge new data into existing product
              : p
          )
        );
        showSuccess('✅ Product updated successfully!');
      } else {
        // === ADD new product ===
        const created = await createProduct(formData);

        // FakeStoreAPI returns id: 21 for all new products (it's fake)
        // We add it to our local list with a temporary ID based on time
        const newProduct = {
          ...formData,
          id: Date.now(), // Temporary unique ID
          rating: { rate: 0, count: 0 },
        };
        setProducts(prev => [newProduct, ...prev]);
        showSuccess('✅ Product added successfully!');
      }

      handleCloseForm();
    } catch (err) {
      setError('Failed to save product. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  // ---- DELETE PRODUCT ----
  async function handleDelete(productId) {
    // Ask for confirmation before deleting
    const confirmed = window.confirm('Are you sure you want to delete this product?');
    if (!confirmed) return;

    try {
      await deleteProduct(productId);

      // Remove from local state
      setProducts(prev => prev.filter(p => p.id !== productId));
      showSuccess('✅ Product deleted successfully!');
    } catch (err) {
      setError('Failed to delete product.');
    }
  }

  // ---- FILTER PRODUCTS FOR ADMIN SEARCH ----
  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(adminSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(adminSearch.toLowerCase())
  );

  // ---- RENDER ----
  return (
    <div className="container admin-page">
      {/* Page header */}
      <h1>⚙️ Admin Dashboard</h1>
      <p className="admin-subtitle">Manage your product catalog</p>

      {/* Success message */}
      {successMsg && (
        <div className="alert alert-success">{successMsg}</div>
      )}

      {/* Error message */}
      {error && (
        <div className="alert alert-error">
          {error}
          <button
            onClick={() => setError(null)}
            style={{ float: 'right', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            ×
          </button>
        </div>
      )}

      {/* Loading spinner */}
      {loading ? (
        <Loading message="Loading admin data..." />
      ) : (
        <>
          {/* Statistics cards */}
          <AdminStats products={products} />

          {/* Top bar: search + add button */}
          <div className="admin-top-bar">
            {/* Search input for admin table */}
            <input
              type="text"
              placeholder="🔍 Search products..."
              value={adminSearch}
              onChange={(e) => setAdminSearch(e.target.value)}
              style={{ padding: '10px 14px', border: '1px solid #ddd', borderRadius: '6px', width: '280px' }}
            />

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: '#888', fontSize: '14px' }}>
                {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </span>

              {/* Add new product button */}
              <button
                className="btn btn-primary"
                onClick={handleAddClick}
              >
                ➕ Add New Product
              </button>
            </div>
          </div>

          {/* Products table */}
          <ProductTable
            products={filteredProducts}
            onEdit={handleEditClick}
            onDelete={handleDelete}
          />
        </>
      )}

      {/* Product Form Modal (shown when showForm is true) */}
      {showForm && (
        <ProductForm
          initialData={editingProduct}
          onSubmit={handleFormSubmit}
          onClose={handleCloseForm}
          loading={saving}
        />
      )}
    </div>
  );
}
