import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";

export default function Profile() {
  const { currentUser } = useAuth();
  const { wishlist, cart } = useStore();

  return (
    <section className="page-section">
      <div className="container">
        <div className="profile-card">
          <div className="profile-avatar">
            {currentUser?.name?.charAt(0)?.toUpperCase()}
          </div>
          <h1 className="section-title">{currentUser?.name}</h1>
          <p className="section-subtitle">{currentUser?.email}</p>

          <div className="profile-grid">
            <div className="profile-box">
              <h3>Account Type</h3>
              <p>{currentUser?.role}</p>
            </div>
            <div className="profile-box">
              <h3>Wishlist Items</h3>
              <p>{wishlist.length}</p>
            </div>
            <div className="profile-box">
              <h3>Cart Items</h3>
              <p>{cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
            </div>
            <div className="profile-box">
              <h3>Status</h3>
              <p>Active Member</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
