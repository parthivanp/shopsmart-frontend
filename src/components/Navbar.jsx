import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";

const categories = ["Electronics", "Fashion", "Sports", "Lifestyle", "Home"];

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { cart, wishlist, searchTerm, setSearchTerm } = useStore();
  const [showCategories, setShowCategories] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const closeTimer = useRef(null);
  const navigate = useNavigate();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setShowCategories(true);
  };

  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => {
      setShowCategories(false);
    }, 220);
  };

  const handleLogout = () => {
    logout();
    setSearchTerm("");
    navigate("/auth");
  };

  const handleCategoryClick = (category) => {
    setShowCategories(false);
    setMobileMenu(false);
    navigate(`/shop?category=${category}`);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/home" className="brand">
          <div className="brand-icon">✦</div>
          <span>ShopSmart</span>
        </Link>

        <div className="nav-search">
          <input
            type="text"
            placeholder="Search products, brands and deals..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              navigate("/shop");
            }}
          />
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMobileMenu((prev) => !prev)}
        >
          ☰
        </button>

        <nav className={`nav-links ${mobileMenu ? "open" : ""}`}>
          <NavLink to="/home" onClick={() => setMobileMenu(false)}>
            Home
          </NavLink>
          <NavLink to="/shop" onClick={() => setMobileMenu(false)}>
            Shop
          </NavLink>

          <div
            className="nav-dropdown"
            onMouseEnter={openDropdown}
            onMouseLeave={closeDropdown}
          >
            <button
              className="plain-link"
              onClick={() => setShowCategories((prev) => !prev)}
            >
              Categories ▾
            </button>

            {showCategories && (
              <div className="dropdown-menu">
                {categories.map((category) => (
                  <button
                    key={category}
                    className="dropdown-item"
                    onClick={() => handleCategoryClick(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/wishlist" onClick={() => setMobileMenu(false)}>
            Wishlist ({wishlist.length})
          </NavLink>

          <NavLink
            to="/cart"
            className="cart-link"
            onClick={() => setMobileMenu(false)}
          >
            Cart
            {totalCartItems > 0 && (
              <span className="cart-count">{totalCartItems}</span>
            )}
          </NavLink>

          <NavLink to="/contact" onClick={() => setMobileMenu(false)}>
            Contact
          </NavLink>
          <NavLink to="/profile" onClick={() => setMobileMenu(false)}>
            Profile
          </NavLink>

          {currentUser?.role === "admin" && (
            <NavLink to="/admin" onClick={() => setMobileMenu(false)}>
              Admin
            </NavLink>
          )}

          <button className="nav-btn light-btn" onClick={handleLogout}>
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}
