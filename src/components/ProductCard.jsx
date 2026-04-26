import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function ProductCard({ product }) {
  const { toggleWishlist, wishlist, addToCart } = useStore();
  const isWishlisted = wishlist.some((item) => item.id === product.id);

  return (
    <div className="product-card">
      <div className="product-image-wrap">
        {product.badge && (
          <span className="badge blue-badge">{product.badge}</span>
        )}
        {product.discount && (
          <span className="badge red-badge discount-badge">
            {product.discount}
          </span>
        )}

        <button
          className={`wishlist-icon ${isWishlisted ? "active-heart" : ""}`}
          onClick={() => toggleWishlist(product)}
        >
          {isWishlisted ? "♥" : "♡"}
        </button>

        <Link to={`/product/${product.id}`}>
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />
        </Link>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <Link to={`/product/${product.id}`} className="product-title">
          {product.title}
        </Link>

        <div className="product-rating">
          <span className="star">★</span>
          <span>{product.rating}</span>
          <span className="review-count">({product.reviews})</span>
        </div>

        <div className="price-row">
          <span className="current-price">${product.price.toFixed(2)}</span>
          {product.oldPrice > 0 && (
            <span className="old-price">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>

        <button className="add-cart-btn" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
