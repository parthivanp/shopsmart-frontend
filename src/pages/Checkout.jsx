import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../utils/formatPrice";

export default function Checkout() {
  const { cart, subtotal, shipping, tax, total, placeOrder } = useStore();

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    card: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (Object.values(form).some((value) => !value.trim())) {
      setMessage("Please fill all checkout fields");
      return;
    }

    setLoading(true);

    const result = await placeOrder();

    setLoading(false);

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    setMessage("Order placed successfully!");

    setTimeout(() => {
      navigate("/orders");
    }, 1200);
  };

  return (
    <section className="page-section">
      <div className="container checkout-grid">
        <form className="checkout-form-box" onSubmit={handlePlaceOrder}>
          <h1 className="section-title">Checkout</h1>

          <p className="section-subtitle">Complete your order securely.</p>

          {message && <div className="compare-banner">{message}</div>}

          <div className="checkout-form-grid">
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
            />

            <input
              name="address"
              placeholder="Street Address"
              value={form.address}
              onChange={handleChange}
            />

            <input
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
            />

            <input
              name="zip"
              placeholder="ZIP Code"
              value={form.zip}
              onChange={handleChange}
            />

            <input
              name="card"
              placeholder="Card Number"
              value={form.card}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="checkout-btn" disabled={loading}>
            {loading ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="checkout-summary-box">
          <h3>Order Review</h3>

          <div className="checkout-items">
            {cart.map((item) => (
              <div key={item._id} className="checkout-item">
                <span>
                  {item.product.title} × {item.quantity}
                </span>

                <span>{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>{formatPrice(shipping)}</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>

          <div className="summary-row total-row">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
