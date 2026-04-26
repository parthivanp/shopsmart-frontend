import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { getBetterProduct } from "../utils/compareProducts";

export default function Cart() {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    subtotal,
    shipping,
    tax,
    total,
    compareItems,
    toggleCompare,
  } = useStore();

  const navigate = useNavigate();

  const selectedProducts = cart.filter((item) =>
    compareItems.includes(item.id),
  );

  const compareResult = useMemo(() => {
    if (selectedProducts.length !== 2) return null;
    return getBetterProduct(selectedProducts[0], selectedProducts[1]);
  }, [selectedProducts]);

  if (cart.length === 0) {
    return (
      <section className="page-section">
        <div className="container empty-box">
          <h2>Your cart is empty</h2>
          <p>Add products to cart and start your shopping journey.</p>
          <Link to="/shop" className="hero-primary-btn">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container">
        <h1 className="section-title">My Cart</h1>
        <p className="section-subtitle">
          Select any two items to compare before checkout.
        </p>

        <div className="cart-layout-grid">
          <div className="cart-items-box">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-left">
                  <input
                    type="checkbox"
                    checked={compareItems.includes(item.id)}
                    onChange={() => toggleCompare(item.id)}
                  />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="cart-image"
                  />
                </div>

                <div className="cart-middle">
                  <Link to={`/product/${item.id}`} className="cart-title">
                    {item.title}
                  </Link>
                  <p className="cart-category">{item.category}</p>
                  <p className="cart-price">${item.price.toFixed(2)}</p>
                </div>

                <div className="cart-right">
                  <div className="qty-box">
                    <button onClick={() => decreaseQty(item.id)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => increaseQty(item.id)}>+</button>
                  </div>
                  <button
                    className="remove-btn-text"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="compare-note">
              Choose 2 products using the checkbox for smart comparison.
            </div>

            {selectedProducts.length === 2 && compareResult && (
              <div className="compare-panel">
                <h3>Compare Two Products</h3>

                <div className="compare-grid">
                  {selectedProducts.map((item) => (
                    <div className="compare-card" key={item.id}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="compare-image"
                      />
                      <h4>{item.title}</h4>
                      <p>
                        <strong>Price:</strong> ${item.price.toFixed(2)}
                      </p>
                      <p>
                        <strong>Rating:</strong> {item.rating}
                      </p>
                      <p>
                        <strong>Reviews:</strong> {item.reviews}
                      </p>
                      <p>
                        <strong>Category:</strong> {item.category}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="compare-winner">
                  Better Choice: <strong>{compareResult.winner.title}</strong> —{" "}
                  {compareResult.reason}
                </div>
              </div>
            )}
          </div>

          <div className="cart-summary-box">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
