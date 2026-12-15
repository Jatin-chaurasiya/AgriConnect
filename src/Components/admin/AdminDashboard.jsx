import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAdmin } from "../../Hooks/useAdmin";
import {
  FaUsers,
  FaUserTie,
  FaUserCheck,
  FaCogs,
  FaCheckCircle,
  FaCalendarCheck,
  FaClock,
  FaFlagCheckered,
} from "react-icons/fa";

const AdminDashboard = () => {
  const { state, fetchDashboard } = useAdmin();
  const { dashboard, loading, error } = state;

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" />
        <p className="mt-2 text-muted">Loading platform overview...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger d-flex justify-content-between align-items-center">
        <span>{error}</span>
        <button className="btn btn-sm btn-outline-danger" onClick={fetchDashboard}>
          Retry
        </button>
      </div>
    );
  }

  const statCards = [
    { label: "Total Farmers", value: dashboard?.totalFarmers ?? 0, icon: <FaUsers className="text-success fs-3" /> },
    { label: "Service Providers", value: dashboard?.totalServiceProviders ?? 0, icon: <FaUserTie className="text-primary fs-3" /> },
    { label: "Registered Users", value: dashboard?.totalRegisteredUsers ?? 0, icon: <FaUserCheck className="text-info fs-3" /> },
    { label: "Total Services", value: dashboard?.totalServices ?? 0, icon: <FaCogs className="text-secondary fs-3" /> },
    { label: "Active Services", value: dashboard?.activeServices ?? 0, icon: <FaCheckCircle className="text-success fs-3" /> },
    { label: "Total Bookings", value: dashboard?.totalBookings ?? 0, icon: <FaCalendarCheck className="text-dark fs-3" /> },
    { label: "Pending Bookings", value: dashboard?.pendingBookings ?? 0, icon: <FaClock className="text-warning fs-3" /> },
    { label: "Completed Bookings", value: dashboard?.completedBookings ?? 0, icon: <FaFlagCheckered className="text-success fs-3" /> },
  ];

  const recentActivities = dashboard?.recentActivities || [];

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold mb-1">Admin Dashboard</h3>
          <p className="text-muted mb-0">
            Real-time platform metrics across farmers, providers, services & bookings
          </p>
        </div>
        <Link to="/admin/reports" className="btn btn-outline-success">
          View Analytics
        </Link>
      </div>

      <div className="row g-3 mb-4">
        {statCards.map((card) => (
          <div className="col-sm-6 col-md-4 col-xl-3" key={card.label}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <small className="text-muted fw-semibold d-block">{card.label}</small>
                  <h3 className="fw-bold mb-0 mt-1">{card.value}</h3>
                </div>
                <div className="p-3 bg-light rounded-circle">{card.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <h5 className="fw-bold mb-0">Recent Platform Bookings</h5>
          <Link to="/admin/bookings" className="btn btn-sm btn-outline-dark">
            Manage Bookings
          </Link>
        </div>
        <div className="card-body p-0">
          {recentActivities.length === 0 ? (
            <div className="text-center py-4 text-muted">
              No recent platform activity found.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Farmer</th>
                    <th>Provider</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {recentActivities.map((b) => (
                    <tr key={b.bookingId}>
                      <td className="fw-semibold">#{b.bookingId}</td>
                      <td>
                        <div>{b.farmerUsername || b.farmerName}</div>
                        <small className="text-muted">{b.farmerEmail}</small>
                      </td>
                      <td>{b.providerBusinessName}</td>
                      <td>{b.serviceName}</td>
                      <td>{b.bookingDate}</td>
                      <td>
                        <span className="badge bg-secondary">{b.status}</span>
                      </td>
                      <td>
                        <span className="badge bg-success-subtle text-success">
                          {b.paymentStatus || "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
