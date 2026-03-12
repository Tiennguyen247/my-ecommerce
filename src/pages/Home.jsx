// ===========================
// HOME PAGE
// The main page of the website.
// Fetches products from the API, handles search/filter/sort, and shows pagination.
// ===========================

import { useState, useEffect } from 'react';
import { getProducts } from '../services/api';
import ProductCard from '../components/product/ProductCard';
import ProductFilter from '../components/product/ProductFilter';
import ProductPagination from '../components/product/ProductPagination';
import Loading from '../components/common/Loading';
import { PRODUCTS_PER_PAGE } from '../utils/constants';

export default function Home() {
  // ---- STATE ----
  const [allProducts, setAllProducts] = useState([]); // All products from API
  const [loading, setLoading] = useState(true);       // Show loading spinner?
  const [error, setError] = useState(null);           // Error message if fetch fails
  const [search, setSearch] = useState('');           // Search text
  const [category, setCategory] = useState('');       // Selected category
  const [sort, setSort] = useState('');               // Sort option
  const [currentPage, setCurrentPage] = useState(1);  // Current pagination page

  // ---- FETCH PRODUCTS ----
  // useEffect runs after the component appears on screen
  // The [] means it only runs once (when the page loads)
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch from API (filtered by category if selected)
        const data = await getProducts(category || null);
        setAllProducts(data);
        setCurrentPage(1); // Reset to first page on new fetch
      } catch (err) {
        setError('Failed to load products. Please try again.');
      } finally {
        setLoading(false); // Always hide spinner, even on error
      }
    }

    fetchData();
  }, [category]); // Re-fetch when category changes

  // ---- FILTER BY SEARCH TEXT ----
  // This runs every time allProducts or search text changes
  const filteredProducts = allProducts.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  // ---- SORT PRODUCTS ----
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'name-asc') return a.title.localeCompare(b.title);
    return 0; // Default: no sorting
  });

  // ---- PAGINATION ----
  // Total number of pages
  const totalPages = Math.ceil(sortedProducts.length / PRODUCTS_PER_PAGE);

  // Slice the products array to only show current page's products
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = sortedProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  // When search or sort changes, go back to page 1
  function handleSearch(value) {
    setSearch(value);
    setCurrentPage(1);
  }

  function handleSort(value) {
    setSort(value);
    setCurrentPage(1);
  }

  function handleCategory(value) {
    setCategory(value);
    setCurrentPage(1);
  }

  // ---- RENDER ----
  return (
    <div>
      {/* Hero Banner */}
      <section className="hero">
        <div className="container">
          <h1>Welcome to ShopReact 🛍️</h1>
          <p>Discover amazing products at great prices</p>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title">Our Products</h2>

          {/* Search + Filter + Sort bar */}
          <ProductFilter
            search={search}
            category={category}
            sort={sort}
            onSearch={handleSearch}
            onCategory={handleCategory}
            onSort={handleSort}
          />

          {/* Loading spinner */}
          {loading && <Loading message="Loading products..." />}

          {/* Error message */}
          {error && (
            <div className="alert alert-error">
              ⚠️ {error}
            </div>
          )}

          {/* Empty state: no products match the search */}
          {!loading && !error && currentProducts.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
              <p style={{ fontSize: '48px' }}>🔍</p>
              <p>No products found. Try a different search term.</p>
            </div>
          )}

          {/* Products Grid */}
          {!loading && !error && currentProducts.length > 0 && (
            <>
              {/* Results count */}
              <p style={{ color: '#888', fontSize: '14px', marginBottom: '10px' }}>
                Showing {currentProducts.length} of {sortedProducts.length} products
              </p>

              {/* The product cards grid */}
              <div className="products-grid">
                {currentProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination controls */}
              <ProductPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </section>
    </div>
  );
}
