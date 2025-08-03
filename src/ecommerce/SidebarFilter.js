// src/ecommerce/SidebarFilter.js
import React from 'react';

export default function SidebarFilter({ filters, setFilters }) {
  const handleCheckboxChange = (category) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    setFilters({ ...filters, categories: newCategories });
  };

  const handleRangeChange = (e) => {
    const [min, max] = e.target.value.split(',').map(Number);
    setFilters({ ...filters, min, max });
  };

  return (
    <div>
      <h5 className="mb-3">Filter by Category</h5>
      {['Men', 'Women', 'Kids'].map((cat) => (
        <div className="form-check" key={cat}>
          <input
            className="form-check-input"
            type="checkbox"
            id={cat}
            checked={filters.categories.includes(cat)}
            onChange={() => handleCheckboxChange(cat)}
          />
          <label className="form-check-label" htmlFor={cat}>
            {cat}
          </label>
        </div>
      ))}

      <h5 className="mt-4 mb-3">Price Range</h5>
      <input
        type="range"
        min="0"
        max="60000"
        value={filters.min}
        onChange={(e) => setFilters({ ...filters, min: Number(e.target.value) })}
        className="form-range mb-2"
      />
      <input
        type="range"
        min="0"
        max="60000"
        value={filters.max}
        onChange={(e) => setFilters({ ...filters, max: Number(e.target.value) })}
        className="form-range mb-2"
      />
      <div>
        ₹{filters.min} - ₹{filters.max}
      </div>
    </div>
  );
}