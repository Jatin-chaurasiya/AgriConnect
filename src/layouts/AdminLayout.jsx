import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
import NotificationBell from "../Components/common/NotificationBell";
import {
  FaTachometerAlt,
  FaUsers,
  FaUserTie,
  FaCogs,
  FaCalendarCheck,
  FaChartBar,
  FaSignOutAlt,
  FaBars,
  FaShieldAlt,
} from "react-icons/fa";

const ADMIN_NAV = [
  { path: "/admin/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
  { path: "/admin/users", label: "Manage Farmers", icon: <FaUsers /> },
  { path: "/admin/providers", label: "Manage Providers", icon: <FaUserTie /> },
  { path: "/admin/services", label: "Manage Services", icon: <FaCogs /> },
  { path: "/admin/bookings", label: "Manage Bookings", icon: <FaCalendarCheck /> },
  { path: "/admin/reports", label: "Reports & Analytics", icon: <FaChartBar /> },
];

const AdminLayout = ({ children }) => {
  const { user, clearUser } = useContext(AppContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    clearUser();
    navigate("/login/admin");
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      <aside
        className={`admin-sidebar text-white d-flex flex-column p-3 ${
          sidebarOpen ? "open" : ""
        }`}
      >
        <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary">
          <div className="d-flex align-items-center gap-2">
            <FaShieldAlt className="text-warning fs-4" />
            <div>
              <div className="fw-bold fs-5 lh-1">AgriConnect</div>
              <small className="text-warning">Admin Console</small>
            </div>
          </div>
          <button
            className="btn btn-sm btn-outline-light d-lg-none"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className="nav flex-column gap-1 flex-grow-1">
          {ADMIN_NAV.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`nav-link d-flex align-items-center gap-2 rounded px-3 py-2 ${
                  active ? "bg-warning text-dark fw-semibold" : "text-white"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={handleLogout}
          className="btn btn-outline-danger text-white border-danger d-flex align-items-center justify-content-center gap-2 mt-3"
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>
      </aside>

      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between shadow-sm">
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-outline-dark btn-sm d-lg-none"
              onClick={() => setSidebarOpen(true)}
            >
              <FaBars />
            </button>
            <h5 className="mb-0 fw-bold text-dark">Platform Administration</h5>
          </div>

          <div className="d-flex align-items-center gap-3">
            <NotificationBell />
            <span className="badge bg-dark text-warning">ADMIN</span>
            <span className="fw-semibold text-dark">
              {user?.username || "Administrator"}
            </span>
          </div>
        </header>

        <main className="p-4 flex-grow-1">{children}</main>
      </div>

      <style>{`
        .admin-sidebar {
          width: 260px;
          min-width: 260px;
          background: linear-gradient(180deg, #142117 0%, #1F3A26 100%);
        }
        @media (max-width: 991px) {
          .admin-sidebar {
            position: fixed;
            top: 0;
            bottom: 0;
            left: -270px;
            z-index: 1050;
            transition: left 0.25s ease;
          }
          .admin-sidebar.open {
            left: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;
