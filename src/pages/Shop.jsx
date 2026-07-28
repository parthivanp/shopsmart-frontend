import { useEffect, useMemo, useReducer, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import { useStore } from "../context/StoreContext";

export default function Shop() {
  const { products, categories, searchTerm, setSearchTerm } = useStore();

  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const categoryFromUrl = params.get("category") || "All";

  const [selectedCategory, dispatchSelectedCategory] = useReducer(
    (_, nextValue) => nextValue,
    categoryFromUrl,
  );

  // Get highest product price dynamically
  const highestPrice = useMemo(() => {
    return products.length
      ? Math.max(...products.map((p) => Number(p.price)))
      : 0;
  }, [products]);

  const [maxPrice, dispatchMaxPrice] = useReducer((_, nextValue) => nextValue, 0);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    dispatchSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  useEffect(() => {
    if (highestPrice > 0) {
      dispatchMaxPrice(highestPrice);
    }
  }, [highestPrice]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category
    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    // Search
    if (searchTerm.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    // Price
    result = result.filter((product) => Number(product.price) <= maxPrice);

    // Rating
    result = result.filter((product) => Number(product.rating) >= minRating);

    // Sorting
    switch (sortBy) {
      case "low-high":
        result.sort((a, b) => a.price - b.price);
        break;

      case "high-low":
        result.sort((a, b) => b.price - a.price);
        break;

      case "highest-rated":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "name":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;

      default:
        break;
    }

    return result;
  }, [products, selectedCategory, searchTerm, maxPrice, minRating, sortBy]);

  const resetFilters = () => {
    dispatchSelectedCategory("All");
    dispatchMaxPrice(highestPrice);
    setMinRating(0);
    setSortBy("featured");
    setSearchTerm("");
  };

  return (
    <section className="page-section">
      <div className="container">
        <h1 className="section-title">Shop All Products</h1>

        <div className="shop-toolbar">
          <input
            type="text"
            className="shop-search-input"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="highest-rated">Highest Rated</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        <div className="shop-layout">
          <ProductFilters
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={dispatchSelectedCategory}
            maxPrice={maxPrice}
            setMaxPrice={dispatchMaxPrice}
            highestPrice={highestPrice}
            minRating={minRating}
            setMinRating={setMinRating}
            resetFilters={resetFilters}
          />

          <div className="shop-content">
            <p className="section-subtitle">
              Showing {filteredProducts.length} products
            </p>

            <div className="product-grid three-col">
              {filteredProducts.length ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))
              ) : (
                <div className="empty-box">
                  <h3>No matching products found</h3>

                  <p>
                    Try changing the search, category, rating or price filters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
