import { Link, useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../utils/formatPrice";

export default function ProductDetails() {
  const { id } = useParams();

  const {
    products,
    addToCart,
    toggleWishlist,
    wishlist,
    isCartActionPending,
    isWishlistActionPending,
  } = useStore();

  const product = products.find((item) => item._id === id);

  if (!product) {
    return (
      <section className="page-section">
        <div className="container empty-box">
          <h2>Product not found</h2>

          <Link to="/shop" className="hero-primary-btn">
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const relatedProducts = products
    .filter(
      (item) => item.category === product.category && item._id !== product._id,
    )
    .slice(0, 4);

  const isWishlisted = wishlist.some(
    (item) => item.product?._id === product._id,
  );
  const cartBusy = isCartActionPending(product._id);
  const wishlistBusy = isWishlistActionPending(product._id);

  return (
    <section className="page-section">
      <div className="container">
        <div className="product-details-layout">
          <div className="details-image-box">
            <img
              src={product.image}
              alt={product.title}
              className="details-image"
            />
          </div>

          <div className="details-content">
            <span className="details-category">{product.category}</span>

            <h1 className="details-title">{product.title}</h1>

            <div className="product-rating details-rating">
              <span className="star">★</span>
              <span>{product.rating}</span>
              <span className="review-count">({product.reviews} reviews)</span>
            </div>

            <div className="details-price-row">
              <span className="details-price">
                {formatPrice(product.price)}
              </span>

              {product.oldPrice > 0 && (
                <span className="details-old-price">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            <p className="details-description">{product.description}</p>

            <div className="details-meta">
              <div>
                <strong>Status:</strong>{" "}
                {product.stock > 0
                  ? `In Stock (${product.stock} left)`
                  : "Out of Stock"}
              </div>

              <div>
                <strong>Badge:</strong> {product.badge || "Featured Product"}
              </div>

              <div>
                <strong>Discount:</strong>{" "}
                {product.discount > 0 ? `${product.discount}%` : "No Discount"}
              </div>
            </div>

            <div className="details-actions">
              <button
                type="button"
                className="add-cart-btn"
                disabled={cartBusy}
                onClick={() => addToCart(product._id)}
              >
                {cartBusy ? "Adding..." : "Add to Cart"}
              </button>

              <button
                type="button"
                disabled={wishlistBusy}
                className={`details-wishlist-btn ${
                  isWishlisted ? "active-outline" : ""
                }`}
                onClick={() => toggleWishlist(product._id)}
              >
                {isWishlisted ? "Remove Wishlist" : "Add to Wishlist"}
              </button>
            </div>
          </div>
        </div>

        <div className="related-wrap">
          <div className="section-flex">
            <div>
              <h2 className="home-section-title">Related Products</h2>

              <p className="section-subtitle">Products you may also like</p>
            </div>
          </div>

          <div className="product-grid four-col">
            {relatedProducts.map((item) => (
              <Link
                key={item._id}
                to={`/product/${item._id}`}
                className="related-card"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="related-image"
                />

                <div className="related-body">
                  <h4>{item.title}</h4>

                  <p>{formatPrice(item.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
