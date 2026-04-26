import { Link, useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, wishlist } = useStore();

  const product = products.find((item) => item.id === Number(id));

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
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 4);

  const isWishlisted = wishlist.some((item) => item.id === product.id);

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
              <span className="details-price">${product.price.toFixed(2)}</span>
              {product.oldPrice > 0 && (
                <span className="details-old-price">
                  ${product.oldPrice.toFixed(2)}
                </span>
              )}
            </div>

            <p className="details-description">{product.description}</p>

            <div className="details-meta">
              <div>
                <strong>Status:</strong>{" "}
                {product.stock ? "In Stock" : "Out of Stock"}
              </div>
              <div>
                <strong>Badge:</strong> {product.badge || "Featured Product"}
              </div>
              <div>
                <strong>Discount:</strong> {product.discount || "No discount"}
              </div>
            </div>

            <div className="details-actions">
              <button
                className="add-cart-btn"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
              <button
                className={`details-wishlist-btn ${isWishlisted ? "active-outline" : ""}`}
                onClick={() => toggleWishlist(product)}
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
                key={item.id}
                to={`/product/${item.id}`}
                className="related-card"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="related-image"
                />
                <div className="related-body">
                  <h4>{item.title}</h4>
                  <p>${item.price.toFixed(2)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
