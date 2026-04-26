import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { signup, login } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("signin");
  const [message, setMessage] = useState("");

  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [signinForm, setSigninForm] = useState({
    email: "",
    password: "",
  });

  const handleSignup = (e) => {
    e.preventDefault();

    if (!signupForm.name || !signupForm.email || !signupForm.password) {
      setMessage("Please fill all signup fields");
      return;
    }

    const result = signup(signupForm);
    if (!result.success) {
      setMessage(result.message);
      return;
    }

    setMessage(result.message);
    setActiveTab("signin");
    setSignupForm({ name: "", email: "", password: "" });
  };

  const handleSignin = (e) => {
    e.preventDefault();

    if (!signinForm.email || !signinForm.password) {
      setMessage("Please enter email and password");
      return;
    }

    const result = login(signinForm);
    if (!result.success) {
      setMessage(result.message);
      return;
    }

    navigate("/home");
  };

  return (
    <section className="auth-page-final">
      <div className="auth-left-panel">
        <div className="auth-content-overlay">
          <span className="auth-tag">
            ✦shopsmart – a smart, modern e-commerce
            platform built with innovation and pride
          </span>
          <h1>Shop smarter with a premium modern storefront</h1>
          <p>
            Compare products, manage wishlist, control your cart, and explore a
            cleaner shopping experience with ShopSmart.
          </p>

          <div className="auth-feature-list">
            <div>✓ best offers</div>
            <div>✓ Compare any 2 products</div>
            <div>✓ Wishlist and cart management</div>
            <div>✓ Better shopping workflow</div>
          </div>
        </div>
      </div>

      <div className="auth-right-panel">
        <div className="auth-box-final">
          <div className="auth-tabs">
            <button
              className={activeTab === "signin" ? "tab-btn active" : "tab-btn"}
              onClick={() => {
                setActiveTab("signin");
                setMessage("");
              }}
            >
              Sign In
            </button>
            <button
              className={activeTab === "signup" ? "tab-btn active" : "tab-btn"}
              onClick={() => {
                setActiveTab("signup");
                setMessage("");
              }}
            >
              Sign Up
            </button>
          </div>

          {message && <div className="auth-message">{message}</div>}

          {activeTab === "signin" ? (
            <form className="auth-form-final" onSubmit={handleSignin}>
              <h2>Welcome Back</h2>
              <p>Login to continue your shopping journey.</p>

              <input
                type="email"
                placeholder="Email address"
                value={signinForm.email}
                onChange={(e) =>
                  setSigninForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
              <input
                type="password"
                placeholder="Password"
                value={signinForm.password}
                onChange={(e) =>
                  setSigninForm((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
              />

              <button type="submit" className="auth-submit-btn">
                Sign In
              </button>

          
            </form>
          ) : (
            <form className="auth-form-final" onSubmit={handleSignup}>
              <h2>Create Account</h2>
              <p>Join ShopSmart and start exploring better deals.</p>

              <input
                type="text"
                placeholder="Full name"
                value={signupForm.name}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, name: e.target.value }))
                }
              />
              <input
                type="email"
                placeholder="Email address"
                value={signupForm.email}
                onChange={(e) =>
                  setSignupForm((prev) => ({ ...prev, email: e.target.value }))
                }
              />
              <input
                type="password"
                placeholder="Create password"
                value={signupForm.password}
                onChange={(e) =>
                  setSignupForm((prev) => ({
                    ...prev,
                    password: e.target.value,
                  }))
                }
              />

              <button type="submit" className="auth-submit-btn">
                Create Account
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
