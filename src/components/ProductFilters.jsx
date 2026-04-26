const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Sports",
  "Lifestyle",
  "Home",
];
const ratings = [0, 4.5, 4, 3.5];

export default function ProductFilters({
  selectedCategory,
  setSelectedCategory,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  resetFilters,
}) {
  return (
    <aside className="filters-box">
      <h3>Filters</h3>

      <div className="filter-group">
        <h4>Categories</h4>
        {categories.map((category) => (
          <label key={category} className="checkbox-row">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === category}
              onChange={() => setSelectedCategory(category)}
            />
            <span>{category}</span>
          </label>
        ))}
      </div>

      <div className="filter-group">
        <h4>Price Range</h4>
        <input
          type="range"
          min="0"
          max="1000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="price-range"
        />
        <div className="range-labels">
          <span>$0</span>
          <span>${maxPrice}</span>
        </div>
      </div>

      <div className="filter-group">
        <h4>Minimum Rating</h4>
        {ratings.map((rating) => (
          <label key={rating} className="checkbox-row">
            <input
              type="radio"
              name="rating"
              checked={minRating === rating}
              onChange={() => setMinRating(rating)}
            />
            <span>{rating === 0 ? "All Ratings" : `${rating}+ Stars`}</span>
          </label>
        ))}
      </div>

      <button className="reset-btn" onClick={resetFilters}>
        Reset Filters
      </button>
    </aside>
  );
}
