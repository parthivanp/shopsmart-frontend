import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AuthPage() {
  const { signup, login } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("signin");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [signinForm, setSigninForm] = useState({
    email: "",
    password: "",
  });

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!signupForm.name || !signupForm.email || !signupForm.password) {
      setMessage("Please fill all signup fields");
      return;
    }

    setLoading(true);

    const result = await signup(signupForm);

    setLoading(false);
    setMessage(result.message);

    if (result.success) {
      setSignupForm({
        name: "",
        email: "",
        password: "",
      });

      navigate(result.user?.role === "admin" ? "/admin/dashboard" : "/home");
    }
  };

  const handleSignin = async (e) => {
    e.preventDefault();

    if (!signinForm.email || !signinForm.password) {
      setMessage("Please enter email and password");
      return;
    }

    setLoading(true);

    const result = await login(signinForm);

    setLoading(false);

    if (!result.success) {
      setMessage(result.message);
      return;
    }

    setSigninForm({
      email: "",
      password: "",
    });

    navigate(result.user?.role === "admin" ? "/admin/dashboard" : "/home");
  };

  return (
    <section className="auth-page-final">
      <div className="auth-left-panel">
        <div className="auth-content-overlay">
          <span className="auth-tag">
            ✦ ShopSmart - A modern e-commerce platform for everyday shopping.
          </span>

          <h1>Shop better with a premium modern storefront</h1>

          <p>
            Browse products, manage your wishlist, control your cart, and enjoy
            a cleaner shopping experience with ShopSmart.
          </p>

          <div className="auth-feature-list">
            <div>✓ Best Offers</div>
            <div>✓ Wishlist & Cart Management</div>
            <div>✓ Secure Checkout Flow</div>
            <div>✓ Better Shopping Workflow</div>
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
                placeholder="Email Address"
                value={signinForm.email}
                onChange={(e) =>
                  setSigninForm({
                    ...signinForm,
                    email: e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="Password"
                value={signinForm.password}
                onChange={(e) =>
                  setSigninForm({
                    ...signinForm,
                    password: e.target.value,
                  })
                }
              />

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>
          ) : (
            <form className="auth-form-final" onSubmit={handleSignup}>
              <h2>Create Account</h2>

              <p>Join ShopSmart and start exploring better deals.</p>

              <input
                type="text"
                placeholder="Full Name"
                value={signupForm.name}
                onChange={(e) =>
                  setSignupForm({
                    ...signupForm,
                    name: e.target.value,
                  })
                }
              />

              <input
                type="email"
                placeholder="Email Address"
                value={signupForm.email}
                onChange={(e) =>
                  setSignupForm({
                    ...signupForm,
                    email: e.target.value,
                  })
                }
              />

              <input
                type="password"
                placeholder="Create Password"
                value={signupForm.password}
                onChange={(e) =>
                  setSignupForm({
                    ...signupForm,
                    password: e.target.value,
                  })
                }
              />

              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
