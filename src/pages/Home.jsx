import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../utils/formatPrice";

export default function Home() {
  const { products, categories, cart, wishlist } = useStore();

  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
  const spotlightProduct = featuredProducts[0] || products[0];

  const stats = [
    {
      label: "Products",
      value: products.length.toString().padStart(2, "0"),
    },
    {
      label: "Categories",
      value: categories.length.toString().padStart(2, "0"),
    },
    {
      label: "Wishlist",
      value: wishlist.length.toString().padStart(2, "0"),
    },
    {
      label: "Cart Items",
      value: cart.reduce((sum, item) => sum + item.quantity, 0).toString().padStart(2, "0"),
    },
  ];

  const highlights = [
    "Fast checkout and secure ordering",
    "Wishlist, cart, and order tracking in one place",
    "Hand-picked products and clean categories",
  ];

  return (
    <>
      <section className="hero-section">
        <div className="container hero-shell">
          <div className="hero-copy">
            <span className="hero-chip">Everything you need in one store</span>

            <h1>Smarter shopping for everyday essentials</h1>

            <p>
              Browse a polished ecommerce store with quick product discovery,
              instant wishlist actions, and a smooth checkout flow on every
              device.
            </p>

            <div className="hero-actions">
              <Link to="/shop" className="hero-primary-btn">
                Start Shopping
              </Link>

              <Link to="/contact" className="hero-secondary-btn">
                Contact Us
              </Link>
            </div>

            <div className="hero-highlights">
              {highlights.map((item) => (
                <div className="hero-highlight" key={item}>
                  <span className="hero-highlight-dot" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="hero-stats">
              {stats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card hero-main-card">
              <div className="hero-main-top">
                <span className="hero-card-label">Featured Pick</span>
                <span className="hero-status">Live</span>
              </div>

              {spotlightProduct ? (
                <>
                  <img
                    src={spotlightProduct.image}
                    alt={spotlightProduct.title}
                    className="hero-product-image"
                  />

                  <div className="hero-product-meta">
                    <div>
                      <p className="hero-product-category">
                        {spotlightProduct.category}
                      </p>
                      <h3>{spotlightProduct.title}</h3>
                    </div>

                    <div className="hero-price-stack">
                      <strong>{formatPrice(spotlightProduct.price)}</strong>
                      {spotlightProduct.oldPrice > 0 && (
                        <span>{formatPrice(spotlightProduct.oldPrice)}</span>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div className="hero-empty-state">
                  <h3>Curated products will appear here</h3>
                  <p>Add products to highlight your best sellers and featured items.</p>
                </div>
              )}
            </div>

            <div className="hero-mini-grid">
              <div className="hero-card hero-mini-card">
                <span className="mini-icon">★</span>
                <div>
                  <strong>Top Rated</strong>
                  <p>Quality picks chosen for your store</p>
                </div>
              </div>

              <div className="hero-card hero-mini-card">
                <span className="mini-icon">↗</span>
                <div>
                  <strong>Fast Actions</strong>
                  <p>Wishlist and cart actions feel instant</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon blue">🛍</div>
              <h3>Easy Shopping</h3>
              <p>Discover quality products at the best prices.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon green">🛒</div>
              <h3>Modern Cart</h3>
              <p>Manage cart quantity, wishlist, and checkout smoothly.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon purple">🚚</div>
              <h3>Fast Shipping</h3>
              <p>Free delivery on orders over ₹50.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon orange">☎</div>
              <h3>24/7 Support</h3>
              <p>Always here to help you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-flex">
            <div>
              <h2 className="home-section-title">Shop by Category</h2>
              <p className="section-subtitle">
                Find the right products faster with curated collections.
              </p>
            </div>

            <Link to="/shop" className="view-all-btn">
              View All Categories
            </Link>
          </div>

          <div className="category-grid">
            {categories.slice(0, 4).map((category) => (
              <Link
                key={category._id}
                to={`/shop?category=${encodeURIComponent(category.name)}`}
                className="category-card"
              >
                <div
                  className="category-image"
                  style={{
                    backgroundImage: `url(${category.image})`,
                  }}
                >
                  <div className="category-overlay">{category.name}</div>
                </div>

                <div className="category-name">{category.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="section-flex">
            <div>
              <h2 className="home-section-title">Featured Products</h2>
              <p className="section-subtitle">
                Explore trending picks from our store.
              </p>
            </div>

            <Link to="/shop" className="view-all-btn">
              View All
            </Link>
          </div>

          <div className="product-grid four-col">
            {featuredProducts.length ? (
              featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <div className="empty-box">
                <h3>No featured products yet</h3>
                <p>Add featured products from the admin panel to showcase them here.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
