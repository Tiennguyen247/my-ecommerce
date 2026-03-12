// ===========================
// PRODUCT PAGINATION COMPONENT
// Shows page number buttons at the bottom of the product list.
// Props:
//   currentPage - which page we're on (starts at 1)
//   totalPages - how many pages exist
//   onPageChange - function to call when user clicks a page button
// ===========================

export default function ProductPagination({ currentPage, totalPages, onPageChange }) {
  // Don't show pagination if there's only one page
  if (totalPages <= 1) return null;

  // Create an array of page numbers: [1, 2, 3, ...]
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="pagination">
      {/* Previous button */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1} // Disabled on first page
      >
        ← Prev
      </button>

      {/* Page number buttons */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={currentPage === page ? 'active' : ''} // Highlight current page
        >
          {page}
        </button>
      ))}

      {/* Next button */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages} // Disabled on last page
      >
        Next →
      </button>
    </div>
  );
}
