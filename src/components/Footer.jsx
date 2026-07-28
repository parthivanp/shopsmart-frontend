import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <>
      <section className="footer-cta">
        <div className="container footer-cta-box">
          <h2>Discover products that fit your lifestyle</h2>
          <p>
            Explore trending categories, save your favorites, and enjoy a clean
            shopping experience from any device.
          </p>
          <Link to="/shop" className="footer-cta-btn">
            Start Shopping
          </Link>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">
                <div className="brand-mark" aria-hidden="true">
                  SS
                </div>

                <div className="brand-copy">
                  <span>ShopSmart</span>
                  <small>Modern E-Commerce Platform</small>
                </div>
              </div>
              <p>
                A premium ecommerce experience with categories, wishlist, cart,
                checkout, and secure order flow.
              </p>
            </div>

            <div>
              <h4>Navigation</h4>
              <ul>
                <li>
                  <Link to="/home">Home</Link>
                </li>
                <li>
                  <Link to="/shop">Shop</Link>
                </li>
                <li>
                  <Link to="/wishlist">Wishlist</Link>
                </li>
                <li>
                  <Link to="/cart">Cart</Link>
                </li>
                <li>
                  <Link to="/orders">Orders</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4>Support</h4>
              <ul>
                <li>
                  <Link to="/contact">Contact</Link>
                </li>
                <li>
                  <Link to="/checkout">Checkout</Link>
                </li>
                <li>
                  <Link to="/profile">Profile</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4>Features</h4>
              <ul>
                <li>
                  <Link to="/shop">Browse Categories</Link>
                </li>
                <li>
                  <Link to="/admin">Admin Panel</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>(C) 2026 ShopSmart. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
