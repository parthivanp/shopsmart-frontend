import { useEffect, useState } from "react";
import api from "../../services/api";
import { formatPrice } from "../../utils/formatPrice";

const statCards = [
  { key: "totalProducts", label: "Total Products" },
  { key: "totalUsers", label: "Total Users" },
  { key: "totalOrders", label: "Total Orders" },
  { key: "totalRevenue", label: "Total Revenue" },
  { key: "pendingOrders", label: "Pending Orders" },
  { key: "deliveredOrders", label: "Delivered Orders" },
];

export default function DashboardHome() {
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    deliveredOrders: 0,
  });
  const [latestOrders, setLatestOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        const { data } = await api.get("/admin/dashboard");

        setDashboard(data.dashboard || {});
        setLatestOrders(data.latestOrders || []);
        setLowStockProducts(data.lowStockProducts || []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="admin-panel-surface">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-panel-surface">
        <h2>Dashboard Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-stack">
      <div className="admin-page-header">
        <div>
          <span className="profile-kicker">Store overview</span>
          <h1 className="section-title">Dashboard</h1>
          <p className="section-subtitle">
            Live store metrics, recent activity, and low stock alerts in one place.
          </p>
        </div>

        <div className="admin-hero-card">
          <span>Revenue</span>
          <strong>{formatPrice(dashboard.totalRevenue)}</strong>
          <small>Since launch</small>
        </div>
      </div>

      <div className="admin-stats-grid">
        {statCards.map((card) => {
          const value =
            card.key === "totalRevenue"
              ? formatPrice(dashboard[card.key] || 0)
              : dashboard[card.key] || 0;

          return (
            <div className="admin-stat-card" key={card.key}>
              <span>{card.label}</span>
              <strong>{value}</strong>
            </div>
          );
        })}
      </div>

      <div className="admin-split-grid">
        <section className="admin-panel-surface">
          <div className="panel-head">
            <h2>Recent Orders</h2>
            <span>{latestOrders.length} orders</span>
          </div>

          <div className="admin-list-stack">
            {latestOrders.length > 0 ? (
              latestOrders.map((order) => (
                <article className="admin-list-card" key={order._id}>
                  <div>
                    <strong>{order.user?.name || "Unknown"}</strong>
                    <p>{order.user?.email || "-"}</p>
                  </div>

                  <div>
                    <span>Items</span>
                    <strong>{order.items?.length || 0}</strong>
                  </div>

                  <div>
                    <span>Total</span>
                    <strong>{formatPrice(order.totalAmount)}</strong>
                  </div>

                  <div>
                    <span>Status</span>
                    <strong>{order.status}</strong>
                  </div>

                  <div>
                    <span>Date</span>
                    <strong>{new Date(order.createdAt).toLocaleDateString()}</strong>
                  </div>
                </article>
              ))
            ) : (
              <div className="empty-box">
                <h3>No recent orders found</h3>
              </div>
            )}
          </div>
        </section>

        <section className="admin-panel-surface">
          <div className="panel-head">
            <h2>Low Stock Products</h2>
            <span>{lowStockProducts.length} alerts</span>
          </div>

          <div className="admin-stock-grid">
            {lowStockProducts.length > 0 ? (
              lowStockProducts.map((product) => (
                <div className="admin-stock-card" key={product._id}>
                  <strong>{product.title}</strong>
                  <span>{product.stock} left</span>
                </div>
              ))
            ) : (
              <div className="empty-box">
                <h3>All products are stocked well</h3>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
