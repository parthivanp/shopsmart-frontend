import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useStore } from "../context/StoreContext";

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { cart, wishlist, categories, searchTerm, setSearchTerm } = useStore();

  const [showCategories, setShowCategories] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const closeTimer = useRef(null);
  const navigate = useNavigate();

  const isAdmin = currentUser?.role === "admin";
  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    return () => {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
      }
    };
  }, []);

  const openDropdown = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    setShowCategories(true);
  };

  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => {
      setShowCategories(false);
    }, 200);
  };

  const handleLogout = () => {
    logout();
    setSearchTerm("");
    navigate("/auth");
  };

  const handleCategoryClick = (category) => {
    setShowCategories(false);
    setMobileMenu(false);
    setSearchTerm("");

    if (!category) {
      navigate("/shop");
      return;
    }

    navigate(`/shop?category=${encodeURIComponent(category)}`);
  };

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to={isAdmin ? "/admin/dashboard" : "/home"} className="brand">
          <div className="brand-mark" aria-hidden="true">
            SS
          </div>

          <div className="brand-copy">
            <span>ShopSmart</span>
            <small>Modern E-Commerce Platform</small>
          </div>
        </Link>

        {!isAdmin && (
          <div className="nav-search">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                navigate("/shop");
              }}
            />
          </div>
        )}

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMobileMenu((prev) => !prev)}
        >
          Menu
        </button>

        <nav className={`nav-links ${mobileMenu ? "open" : ""}`}>
          {isAdmin ? (
            <>
              <NavLink to="/admin/dashboard" onClick={closeMobileMenu}>
                Dashboard
              </NavLink>

              <NavLink to="/admin/products" onClick={closeMobileMenu}>
                Products
              </NavLink>

              <NavLink to="/admin/orders" onClick={closeMobileMenu}>
                Orders
              </NavLink>

              <NavLink to="/admin/users" onClick={closeMobileMenu}>
                Users
              </NavLink>

              <button className="nav-btn light-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/home" onClick={closeMobileMenu}>
                Home
              </NavLink>

              <NavLink to="/shop" onClick={closeMobileMenu}>
                Shop
              </NavLink>

              <div
                className="nav-dropdown"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                <button
                  type="button"
                  className="plain-link"
                  onClick={() => setShowCategories((prev) => !prev)}
                >
                  Categories ▾
                </button>

                {showCategories && (
                  <div className="dropdown-menu">
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => handleCategoryClick("")}
                    >
                      All
                    </button>

                    {categories.map((category) => (
                      <button
                        key={category._id}
                        type="button"
                        className="dropdown-item"
                        onClick={() => handleCategoryClick(category.name)}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <NavLink to="/wishlist" onClick={closeMobileMenu}>
                Wishlist ({wishlist.length})
              </NavLink>

              <NavLink
                to="/cart"
                className="cart-link"
                onClick={closeMobileMenu}
              >
                Cart
                {totalCartItems > 0 && (
                  <span className="cart-count">{totalCartItems}</span>
                )}
              </NavLink>

              <NavLink to="/orders" onClick={closeMobileMenu}>
                Orders
              </NavLink>

              <NavLink to="/contact" onClick={closeMobileMenu}>
                Contact
              </NavLink>

              <NavLink to="/profile" onClick={closeMobileMenu}>
                Profile
              </NavLink>

              <button className="nav-btn light-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
