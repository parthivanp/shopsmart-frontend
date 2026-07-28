import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "D", path: "/admin/dashboard" },
  { id: "products", label: "Products", icon: "P", path: "/admin/products" },
  { id: "orders", label: "Orders", icon: "O", path: "/admin/orders" },
  { id: "users", label: "Users", icon: "U", path: "/admin/users" },
];

export default function AdminSidebar({ activePage }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <aside className="admin-sidebar-panel">
      <div className="admin-sidebar-brand">
        <div className="brand-mark" aria-hidden="true">
          SS
        </div>

        <div>
          <h2>Admin Panel</h2>
          <p>Manage store operations from one place.</p>
        </div>
      </div>

      <div className="admin-sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`admin-nav-btn ${
              activePage === item.id ? "admin-nav-btn-active" : ""
            }`}
            onClick={() => navigate(item.path)}
          >
            <span className="admin-nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <button type="button" className="admin-logout-btn" onClick={handleLogout}>
        Logout
      </button>
    </aside>
  );
}
