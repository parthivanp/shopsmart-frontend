import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import DashboardHome from "../components/admin/DashboardHome";
import AdminProducts from "../components/admin/AdminProducts";
import AdminOrders from "../components/admin/AdminOrders";
import AdminUsers from "../components/admin/AdminUsers";
import AdminSidebar from "../components/admin/AdminSidebar";

const pageMap = {
  dashboard: DashboardHome,
  products: AdminProducts,
  orders: AdminOrders,
  users: AdminUsers,
};

export default function Admin() {
  const { currentUser } = useAuth();
  const location = useLocation();

  if (currentUser?.role !== "admin") {
    return (
      <section className="page-section">
        <div className="container empty-box">
          <h2>Access Denied</h2>
          <p>Only administrators can access this page.</p>
        </div>
      </section>
    );
  }

  const activePage = location.pathname.split("/")[2] || "dashboard";
  const ActiveComponent = pageMap[activePage];

  if (!ActiveComponent) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <section className="page-section">
      <div className="container admin-layout">
        <AdminSidebar activePage={activePage} />

        <div className="admin-content">
          <ActiveComponent />
        </div>
      </div>
    </section>
  );
}
