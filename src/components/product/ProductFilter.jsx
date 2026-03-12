// ===========================
// PRODUCT FILTER COMPONENT
// Search box + category dropdown + sort dropdown
// Props:
//   search - current search text
//   category - current selected category
//   sort - current sort option
//   onSearch - function to call when search changes
//   onCategory - function to call when category changes
//   onSort - function to call when sort changes
// ===========================

import { CATEGORIES, SORT_OPTIONS } from '../../utils/constants';

export default function ProductFilter({ search, category, sort, onSearch, onCategory, onSort }) {
  return (
    <div className="filter-bar">
      {/* Search input */}
      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        // onChange fires on every keystroke
        onChange={(e) => onSearch(e.target.value)}
        style={{ minWidth: '200px' }}
      />

      {/* Category dropdown */}
      <select
        value={category}
        onChange={(e) => onCategory(e.target.value)}
      >
        {/* Render each category option from constants.js */}
        {CATEGORIES.map((cat) => (
          <option key={cat.value} value={cat.value}>
            {cat.label}
          </option>
        ))}
      </select>

      {/* Sort dropdown */}
      <select
        value={sort}
        onChange={(e) => onSort(e.target.value)}
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
