import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../utils/formatPrice";

export default function Profile() {
  const { currentUser } = useAuth();
  const { wishlist, cart, total } = useStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const stats = [
    {
      label: "Account",
      value: currentUser?.role === "admin" ? "Admin" : "Customer",
    },
    {
      label: "Wishlist",
      value: String(wishlist.length).padStart(2, "0"),
    },
    {
      label: "Cart Items",
      value: String(cartCount).padStart(2, "0"),
    },
    {
      label: "Cart Total",
      value: formatPrice(total || 0),
    },
  ];

  const recentAddress = currentUser?.addresses?.[0];

  return (
    <section className="page-section">
      <div className="container profile-page">
        <div className="profile-hero">
          <div className="profile-identity">
            <div className="profile-avatar">
              {currentUser?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div>
              <span className="profile-kicker">Your account</span>
              <h1 className="section-title">
                Welcome back, {currentUser?.name || "User"}
              </h1>
              <p className="section-subtitle">
                {currentUser?.email || "No email available"}
              </p>
            </div>
          </div>

          <div className="profile-chip-row">
            <span className="profile-status-chip">Active Member</span>
            <span className="profile-status-chip profile-status-chip-soft">
              {currentUser?.role || "user"}
            </span>
          </div>
        </div>

        <div className="profile-stats-grid">
          {stats.map((stat) => (
            <div className="profile-stat-card" key={stat.label}>
              <span>{stat.label}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </div>

        <div className="profile-layout-grid">
          <div className="profile-panel">
            <div className="profile-panel-head">
              <h2>Account Details</h2>
              <Link to="/shop" className="view-all-btn">
                Continue Shopping
              </Link>
            </div>

            <div className="profile-details-grid">
              <div className="profile-detail-box">
                <span>Name</span>
                <strong>{currentUser?.name || "User"}</strong>
              </div>

              <div className="profile-detail-box">
                <span>Email</span>
                <strong>{currentUser?.email || "-"}</strong>
              </div>

              <div className="profile-detail-box">
                <span>Phone</span>
                <strong>{currentUser?.phone || "Not added"}</strong>
              </div>

              <div className="profile-detail-box">
                <span>Role</span>
                <strong>{currentUser?.role || "user"}</strong>
              </div>
            </div>
          </div>

          <div className="profile-panel profile-panel-accent">
            <h2>Delivery Info</h2>

            {recentAddress ? (
              <div className="profile-address-card">
                <strong>{recentAddress.fullName || currentUser?.name}</strong>
                <p>{recentAddress.street}</p>
                <p>
                  {recentAddress.city}, {recentAddress.state}{" "}
                  {recentAddress.pincode}
                </p>
                <p>{recentAddress.country}</p>
                <p>{recentAddress.phone || currentUser?.phone || "-"}</p>
              </div>
            ) : (
              <div className="empty-box profile-empty">
                <h3>No saved address yet</h3>
                <p>Add your delivery address during checkout for faster ordering.</p>
              </div>
            )}

            <div className="profile-quick-links">
              <Link to="/orders">View Orders</Link>
              <Link to="/wishlist">Open Wishlist</Link>
              <Link to="/cart">Go to Cart</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
