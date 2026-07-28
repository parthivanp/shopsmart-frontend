import { useEffect, useState } from "react";
import api from "../../services/api";
import { formatPrice } from "../../utils/formatPrice";

const statusOptions = ["Pending", "Packed", "Shipped", "Delivered", "Cancelled"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const loadOrders = async () => {
    try {
      const { data } = await api.get("/orders");
      setOrders(data.orders || []);
    } catch (error) {
      console.error(error);
      setMessage("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });

      setOrders((prev) =>
        prev.map((order) =>
          order._id === id
            ? {
                ...order,
                status,
              }
            : order,
        ),
      );

      setMessage("Order updated successfully");
    } catch (error) {
      console.error(error);
      setMessage("Failed to update order");
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => {
      void loadOrders();
    });
  }, []);

  if (loading) {
    return (
      <div className="admin-panel-surface">
        <h2>Loading Orders...</h2>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-stack">
      <div className="admin-page-header">
        <div>
          <span className="profile-kicker">Order control</span>
          <h1 className="section-title">Orders Management</h1>
          <p className="section-subtitle">
            Review customer orders and update fulfillment status without the layout breaking.
          </p>
        </div>
      </div>

      {message && <div className="compare-banner">{message}</div>}

      <div className="admin-orders-grid">
        {orders.length > 0 ? (
          orders.map((order) => (
            <article className="admin-order-card" key={order._id}>
              <div className="admin-order-head">
                <div>
                  <span className="order-kicker">
                    Order #{order._id.slice(-6).toUpperCase()}
                  </span>
                  <h3>{order.user?.name || "Unknown Customer"}</h3>
                  <p>{order.user?.email || "-"}</p>
                </div>

                <span className={`status-pill status-${String(order.status).toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div className="admin-order-meta">
                <div>
                  <span>Items</span>
                  <strong>{order.items?.length || 0}</strong>
                </div>

                <div>
                  <span>Total</span>
                  <strong>{formatPrice(order.totalAmount)}</strong>
                </div>

                <div>
                  <span>Date</span>
                  <strong>{new Date(order.createdAt).toLocaleDateString()}</strong>
                </div>
              </div>

              <div className="admin-order-items">
                {order.items?.map((item) => (
                  <div className="admin-order-item" key={item._id || item.product?._id}>
                    <div className="admin-order-item-info">
                      <strong>{item.product?.title || "Product"}</strong>
                      <span>Qty {item.quantity}</span>
                    </div>
                    <span>{formatPrice(item.price || item.product?.price || 0)}</span>
                  </div>
                ))}
              </div>

              <div className="admin-order-actions">
                <select
                  value={order.status}
                  onChange={(e) =>
                    setOrders((prev) =>
                      prev.map((current) =>
                        current._id === order._id
                          ? {
                              ...current,
                              status: e.target.value,
                            }
                          : current,
                      ),
                    )
                  }
                >
                  {statusOptions.map((status) => (
                    <option value={status} key={status}>
                      {status}
                    </option>
                  ))}
                </select>

                <button
                  className="small-btn edit-btn"
                  onClick={() => updateStatus(order._id, order.status)}
                  type="button"
                >
                  Update
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-box">
            <h3>No orders yet</h3>
            <p>Customer orders will appear here once they start checking out.</p>
          </div>
        )}
      </div>
    </div>
  );
}
