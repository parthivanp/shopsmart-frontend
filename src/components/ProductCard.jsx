import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../utils/formatPrice";

export default function ProductCard({ product }) {
  const {
    toggleWishlist,
    wishlist,
    compareItems,
    toggleCompare,
    addToCart,
    isCartActionPending,
    isWishlistActionPending,
  } = useStore();

  const isWishlisted = wishlist.some(
    (item) => item.product?._id === product._id,
  );

  const cartBusy = isCartActionPending(product._id);
  const wishlistBusy = isWishlistActionPending(product._id);
  const isCompareSelected = compareItems.includes(product._id);

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        {product.badge && <span className="badge blue-badge">{product.badge}</span>}

        {product.discount > 0 && (
          <span className="badge red-badge discount-badge">-{product.discount}%</span>
        )}

        <button
          type="button"
          disabled={wishlistBusy}
          className={`wishlist-icon ${isWishlisted ? "active-heart" : ""}`}
          onClick={() => toggleWishlist(product._id)}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

        <Link to={`/product/${product._id}`} className="product-image-link">
          <img src={product.image} alt={product.title} className="product-image" />
        </Link>
      </div>

      <div className="product-info">
        <p className="product-category">
          {product.category?.name || product.category}
        </p>

        <Link to={`/product/${product._id}`} className="product-title">
          {product.title}
        </Link>

        <div className="product-footer">
          <div className="product-rating">
            <span className="star">★</span>
            <span>{product.rating}</span>
            <span className="review-count">({product.reviews})</span>
          </div>

          <div className="price-row">
            <span className="current-price">{formatPrice(product.price)}</span>

            {product.oldPrice > 0 && (
              <span className="old-price">{formatPrice(product.oldPrice)}</span>
            )}
          </div>

          <button
            type="button"
            className={`compare-toggle-btn ${
              isCompareSelected ? "compare-toggle-active" : ""
            }`}
            onClick={() => toggleCompare(product._id)}
          >
            {isCompareSelected ? "Remove from Compare" : "Compare Product"}
          </button>
        </div>

        <button
          type="button"
          className="add-cart-btn"
          disabled={cartBusy}
          onClick={() => addToCart(product._id)}
        >
          {cartBusy ? "Adding..." : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
