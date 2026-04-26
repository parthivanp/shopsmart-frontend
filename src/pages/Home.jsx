import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const categories = [
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Sports",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Home",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <section className="hero-section">
        <div className="container hero-box">
          <span className="hero-chip">AI Powered Shopping Experience</span>
          <h1>Shop Smarter with AI Assistance</h1>
          <p>
            Get personalized recommendations, compare products instantly, and
            make confident purchasing decisions with our AI shopping assistant.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="hero-primary-btn">
              Start Shopping
            </Link>
            <Link to="/contact" className="hero-secondary-btn">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon blue">💡</div>
              <h3>AI Assistant</h3>
              <p>Get instant product recommendations</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon green">🛒</div>
              <h3>Modern Cart</h3>
              <p>Manage cart quantity, wishlist, and checkout smoothly</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon purple">🚚</div>
              <h3>Fast Shipping</h3>
              <p>Free delivery on orders over $50</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon orange">🎧</div>
              <h3>24/7 Support</h3>
              <p>Always here to help you</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <h2 className="home-section-title center-text">Shop by Category</h2>

          <div className="category-grid">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={`/shop?category=${category.name}`}
                className="category-card"
              >
                <div
                  className="category-image"
                  style={{ backgroundImage: `url(${category.image})` }}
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
                Explore trending picks from our store
              </p>
            </div>
            <Link to="/shop" className="view-all-btn">
              View All
            </Link>
          </div>

          <div className="product-grid four-col">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
