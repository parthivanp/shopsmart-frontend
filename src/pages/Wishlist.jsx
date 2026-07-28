import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";

export default function Wishlist() {
  const { wishlist } = useStore();

  return (
    <section className="page-section">
      <div className="container">
        <h1 className="section-title">My Wishlist</h1>

        <p className="section-subtitle">
          Save and revisit your favorite products anytime.
        </p>

        {wishlist.length === 0 ? (
          <div className="empty-box">
            <h3>No products in wishlist</h3>

            <p>Start browsing and save your favorite items here.</p>

            <Link to="/shop" className="hero-primary-btn">
              Continue Browsing
            </Link>
          </div>
        ) : (
          <>
            <div className="wishlist-topbar">
              <Link to="/shop" className="view-all-btn">
                Continue Browsing
              </Link>
            </div>

            <div className="product-grid four-col">
              {wishlist.map((item) => (
                <ProductCard key={item._id} product={item.product} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
