import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { getBetterProduct } from "../utils/compareProducts";
import { formatPrice } from "../utils/formatPrice";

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
    clearCompareItems,
  } = useStore();

  const navigate = useNavigate();

  const selectedProducts = cart.filter((item) =>
    compareItems.includes(item.product._id),
  );

  const compareResult =
    selectedProducts.length === 2
      ? getBetterProduct(
          selectedProducts[0].product,
          selectedProducts[1].product,
        )
      : null;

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
          Select any two items to compare price, rating, and reviews before checkout.
        </p>

        <div className="cart-layout-grid">
          <div className="cart-items-box">
            <div className="cart-compare-header">
              <div>
                <h3>Compare Items</h3>
                <p>
                  Pick up to 2 products. We will highlight the better choice
                  automatically.
                </p>
              </div>

              <div className="cart-compare-chip">
                {compareItems.length}/2 selected
              </div>
            </div>

            {cart.map((item) => (
              <div className="cart-item" key={item._id}>
                <input
                  type="checkbox"
                  className="compare-checkbox"
                  checked={compareItems.includes(item.product._id)}
                  onChange={() => toggleCompare(item.product._id)}
                  aria-label={`Compare ${item.product.title}`}
                />

                <img
                  src={item.product.image}
                  alt={item.product.title}
                  className="cart-image"
                />

                <div className="cart-middle">
                  <Link
                    to={`/product/${item.product._id}`}
                    className="cart-title"
                  >
                    {item.product.title}
                  </Link>

                  <p className="cart-category">{item.product.category}</p>

                  <p className="cart-price">
                    {formatPrice(item.product.price)}
                  </p>
                </div>

                <div className="cart-right">
                  <div className="qty-box">
                    <button onClick={() => decreaseQty(item)}>-</button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQty(item)}>+</button>
                  </div>

                  <button
                    className="remove-btn-text"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="compare-note">
              Choose 2 products using the checkbox for instant comparison.
            </div>

            {selectedProducts.length === 2 && compareResult && (
                <div className="compare-panel">
                  <div className="compare-panel-head">
                    <h3>Compare Two Products</h3>

                    <button
                    type="button"
                    className="reset-btn compare-clear-btn"
                    onClick={clearCompareItems}
                      >
                        Clear Compare
                      </button>
                    </div>

                <div className="compare-winner">
                  Best Pick: <strong>{compareResult.winner.title}</strong> -{" "}
                  {compareResult.reason}
                </div>

                <div className="compare-grid">
                  {selectedProducts.map((item) => (
                    <div
                      className={`compare-card ${
                        compareResult.winner._id === item.product._id
                          ? "compare-card-winner"
                          : ""
                      }`}
                      key={item._id}
                    >
                      {compareResult.winner._id === item.product._id && (
                        <span className="compare-card-badge">Best Value</span>
                      )}

                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="compare-image"
                      />

                      <h4>{item.product.title}</h4>

                      <p>
                        <strong>Price:</strong>{" "}
                        {formatPrice(item.product.price)}
                      </p>

                      <p>
                        <strong>Rating:</strong> {item.product.rating}
                      </p>

                      <p>
                        <strong>Reviews:</strong> {item.product.reviews}
                      </p>

                      <p>
                        <strong>Category:</strong> {item.product.category}
                      </p>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {selectedProducts.length > 0 && selectedProducts.length < 2 && (
              <div className="compare-note compare-hint">
                Select one more product to see the comparison result here.
              </div>
            )}
          </div>

          <div className="cart-summary-box">
            <h3>Order Summary</h3>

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
