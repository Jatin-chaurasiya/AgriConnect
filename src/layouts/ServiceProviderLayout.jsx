import React, { useContext, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AppContext } from "../Context/AppContext";
import NotificationBell from "../Components/common/NotificationBell";
import {
  FaTachometerAlt,
  FaTools,
  FaPlusCircle,
  FaClipboardList,
  FaHistory,
  FaUserCircle,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";

const NAV_ITEMS = [
  { path: "/provider/dashboard", label: "Dashboard", icon: <FaTachometerAlt /> },
  { path: "/provider/my-services", label: "My Services", icon: <FaTools /> },
  { path: "/provider/add-service", label: "Add New Service", icon: <FaPlusCircle /> },
  { path: "/provider/BookingRequest", label: "Manage Bookings", icon: <FaClipboardList /> },
  { path: "/provider/BookingHistory", label: "Booking History", icon: <FaHistory /> },
  { path: "/provider/profile", label: "My Profile", icon: <FaUserCircle /> },
];

const ServiceProviderLayout = ({ children }) => {
  const { user, clearUser } = useContext(AppContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    clearUser();
    navigate("/login/provider");
  };

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <aside
        className={`provider-sidebar text-white d-flex flex-column p-3 ${
          sidebarOpen ? "open" : ""
        }`}
      >
        <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-success">
          <div className="d-flex align-items-center gap-2">
            <i className="fas fa-leaf text-warning fs-4"></i>
            <div>
              <div className="fw-bold fs-5 lh-1">AgriConnect</div>
              <small className="text-warning">Service Provider</small>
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
          {NAV_ITEMS.map((item) => {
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

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between shadow-sm">
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-outline-success btn-sm d-lg-none"
              onClick={() => setSidebarOpen(true)}
            >
              <FaBars />
            </button>
            <h5 className="mb-0 fw-bold text-success">
              Service Provider Portal
            </h5>
          </div>

          <div className="d-flex align-items-center gap-3">
            <NotificationBell />
            <span className="badge bg-success-subtle text-success border border-success">
              PROVIDER
            </span>
            <span className="fw-semibold text-dark">
              {user?.username || "Provider"}
            </span>
          </div>
        </header>

        <main className="p-4 flex-grow-1">{children}</main>
      </div>

      <style>{`
        .provider-sidebar {
          width: 260px;
          min-width: 260px;
          background: linear-gradient(180deg, #1B2D12 0%, #2D5016 100%);
        }
        @media (max-width: 991px) {
          .provider-sidebar {
            position: fixed;
            top: 0;
            bottom: 0;
            left: -270px;
            z-index: 1050;
            transition: left 0.25s ease;
          }
          .provider-sidebar.open {
            left: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default ServiceProviderLayout;
