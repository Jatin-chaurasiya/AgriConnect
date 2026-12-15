import React, { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaCheckDouble } from "react-icons/fa";
import { AppContext } from "../../Context/AppContext";
import { useNotifications } from "../../Hooks/useNotifications";

const NotificationBell = ({ buttonClassName = "btn btn-outline-secondary btn-sm position-relative" }) => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const {
    state,
    fetchNotifications,
    fetchUnreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications();
  const { notifications, unreadCount, loading } = state;

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (!user) return;
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, [user, fetchUnreadCount]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  if (!user) return null;

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      fetchNotifications(0, 15);
    }
  };

  const handleNotificationClick = async (item) => {
    if (!item.read) {
      await markAsRead(item.id);
    }
    setOpen(false);

    const role = user.role;
    if (role === "PROVIDER") {
      if (item.relatedBookingId) navigate("/provider/BookingRequest");
      else if (item.relatedServiceId) navigate("/provider/my-services");
      else navigate("/provider/dashboard");
    } else if (role === "ADMIN") {
      if (item.relatedBookingId) navigate("/admin/bookings");
      else if (item.relatedServiceId) navigate("/admin/services");
      else navigate("/admin/dashboard");
    } else {
      if (item.relatedBookingId) navigate("/MyBooking");
      else if (item.relatedServiceId) navigate("/BookService");
    }
  };

  return (
    <div className="position-relative" ref={dropdownRef}>
      <button
        type="button"
        className={buttonClassName}
        onClick={handleToggle}
        aria-label="Notifications"
      >
        <FaBell />
        {unreadCount > 0 && (
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{ fontSize: "0.65rem" }}
          >
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          className="card shadow-lg border-0 position-absolute end-0 mt-2"
          style={{ width: 350, maxWidth: "90vw", zIndex: 1070 }}
        >
          <div className="card-header bg-white d-flex justify-content-between align-items-center py-2">
            <span className="fw-bold text-dark">Notifications</span>
            {unreadCount > 0 && (
              <button
                type="button"
                className="btn btn-link btn-sm text-decoration-none p-0"
                onClick={markAllAsRead}
              >
                <FaCheckDouble className="me-1" />
                Mark all read
              </button>
            )}
          </div>

          <div
            className="list-group list-group-flush"
            style={{ maxHeight: 360, overflowY: "auto" }}
          >
            {loading ? (
              <div className="text-center py-4">
                <div className="spinner-border spinner-border-sm text-success" />
              </div>
            ) : notifications.length === 0 ? (
              <div className="text-center py-4 text-muted small">
                No notifications yet.
              </div>
            ) : (
              notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => handleNotificationClick(n)}
                  className={`list-group-item list-group-item-action text-start ${
                    !n.read ? "bg-success-subtle" : ""
                  }`}
                >
                  <div className="d-flex justify-content-between align-items-start gap-2">
                    <div className="fw-semibold small text-dark">{n.title}</div>
                    {!n.read && (
                      <span
                        className="badge bg-success rounded-pill"
                        style={{ fontSize: "0.6rem" }}
                      >
                        New
                      </span>
                    )}
                  </div>
                  <div className="small text-secondary mt-1">{n.message}</div>
                  {n.createdAt && (
                    <div className="text-muted mt-1" style={{ fontSize: "0.7rem" }}>
                      {new Date(n.createdAt).toLocaleString()}
                    </div>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
