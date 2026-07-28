import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { formatPrice } from "../utils/formatPrice";

const statusLabels = {
  Pending: "Pending",
  Packed: "Packed",
  Shipped: "Shipped",
  Delivered: "Delivered",
  Cancelled: "Cancelled",
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/orders/my-orders");
        setOrders(data.orders || []);
      } catch (error) {
        setMessage(
          error.response?.data?.message || "Failed to load your orders",
        );
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  const sortedOrders = useMemo(() => {
    return [...orders].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    );
  }, [orders]);

  const getOrderItemCount = (order) => {
    return order.items.reduce((sum, item) => sum + item.quantity, 0);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Delivered":
        return "status-pill status-delivered";
      case "Shipped":
        return "status-pill status-shipped";
      case "Packed":
        return "status-pill status-packed";
      case "Cancelled":
        return "status-pill status-cancelled";
      default:
        return "status-pill status-pending";
    }
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="container empty-box">Loading your order packages...</div>
      </section>
    );
  }

  if (message) {
    return (
      <section className="page-section">
        <div className="container empty-box">
          <h2>Orders</h2>
          <p>{message}</p>
          <Link to="/shop" className="hero-primary-btn">
            Go Shopping
          </Link>
        </div>
      </section>
    );
  }

  if (sortedOrders.length === 0) {
    return (
      <section className="page-section">
        <div className="container empty-box">
          <h2>No orders yet</h2>
          <p>Once you place an order, your package history will show here.</p>
          <Link to="/shop" className="hero-primary-btn">
            Start Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container orders-page">
        <div className="section-flex">
          <div>
            <h1 className="section-title">My Orders</h1>
            <p className="section-subtitle">
              Track every package, product, and delivery status from one place.
            </p>
          </div>
          <div className="orders-summary-chip">
            {sortedOrders.length} package
            {sortedOrders.length !== 1 ? "s" : ""} ordered
          </div>
        </div>

        <div className="orders-list">
          {sortedOrders.map((order, index) => (
            <article className="order-card" key={order._id}>
              <div className="order-card-top">
                <div>
                  <p className="order-kicker">Package #{index + 1}</p>
                  <h3>{order._id.slice(-8).toUpperCase()}</h3>
                  <p className="order-subline">
                    Placed on {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className={getStatusClass(order.status)}>
                  {statusLabels[order.status] || order.status}
                </div>
              </div>

              <div className="order-meta-grid">
                <div className="order-meta-box">
                  <span>Items</span>
                  <strong>{getOrderItemCount(order)}</strong>
                </div>

                <div className="order-meta-box">
                  <span>Payment</span>
                  <strong>{order.paymentMethod}</strong>
                </div>

                <div className="order-meta-box">
                  <span>Total</span>
                  <strong>{formatPrice(order.totalAmount)}</strong>
                </div>
              </div>

              <div className="order-items-list">
                {order.items.map((item) => (
                  <div className="order-item-row" key={item._id}>
                    <img
                      src={item.product?.image}
                      alt={item.product?.title}
                      className="order-item-image"
                    />

                    <div className="order-item-info">
                      <Link
                        to={`/product/${item.product?._id}`}
                        className="order-item-title"
                      >
                        {item.product?.title || "Product"}
                      </Link>
                      <p>{item.product?.category}</p>
                    </div>

                    <div className="order-item-qty">
                      x{item.quantity}
                    </div>

                    <div className="order-item-price">
                      {formatPrice(item.product?.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
