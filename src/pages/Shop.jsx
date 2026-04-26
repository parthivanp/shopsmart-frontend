import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";
import { useStore } from "../context/StoreContext";

export default function Shop() {
  const { products, searchTerm, setSearchTerm } = useStore();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const categoryFromUrl = params.get("category") || "All";

  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All") {
      result = result.filter(
        (product) => product.category === selectedCategory,
      );
    }

    if (searchTerm.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    result = result.filter((product) => product.price <= maxPrice);
    result = result.filter((product) => product.rating >= minRating);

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
    setSelectedCategory("All");
    setMaxPrice(1000);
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
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            minRating={minRating}
            setMinRating={setMinRating}
            resetFilters={resetFilters}
          />

          <div className="shop-content">
            <p className="section-subtitle">
              Showing {filteredProducts.length} products
            </p>

            <div className="product-grid three-col">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="empty-box">
                  <h3>No matching products found</h3>
                  <p>
                    Try changing search, category, rating, or price filters.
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
