export default function ProductFilters({
  categories,
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  highestPrice,
  minRating,
  setMinRating,
  resetFilters,
}) {
  const ratingLabel =
    minRating === 0 ? "All ratings" : `${Number(minRating).toFixed(1)}+ stars`;

  return (
    <aside className="filters-box">
      <h3>Filters</h3>

      <div className="filter-group">
        <h4>Categories</h4>

        <label className="checkbox-row">
          <input
            type="radio"
            name="category"
            checked={selectedCategory === "All"}
            onChange={() => setSelectedCategory("All")}
          />
          <span>All</span>
        </label>

        {categories.map((category) => (
          <label key={category._id} className="checkbox-row">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === category.name}
              onChange={() => setSelectedCategory(category.name)}
            />
            <span>{category.name}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Price Range</h4>

        <input
          type="range"
          min={0}
          max={highestPrice}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="price-range"
        />

        <div className="range-labels">
          <span>Rs 0</span>
          <span>Rs {maxPrice.toLocaleString("en-IN")}</span>
        </div>
      </div>

      <div className="filter-group">
        <h4>Minimum Rating</h4>

        <input
          type="range"
          min="0"
          max="5"
          step="0.5"
          value={minRating}
          onChange={(e) => setMinRating(Number(e.target.value))}
          className="price-range"
        />

        <div className="range-labels">
          <span>All</span>
          <span>{ratingLabel}</span>
        </div>
      </div>

      <button type="button" className="reset-btn" onClick={resetFilters}>
        Reset Filters
      </button>
    </aside>
  );
}
