import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useServiceProvider } from "../../Hooks/useServiceProvider";
import {
  FaTools,
  FaCheckCircle,
  FaClock,
  FaHandshake,
  FaTimesCircle,
  FaFlagCheckered,
  FaPlusCircle,
} from "react-icons/fa";

const ProviderDashboard = () => {
  const { state, fetchDashboard } = useServiceProvider();
  const { dashboard, loading, error } = state;

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" role="status" />
        <p className="mt-2 text-muted">Loading provider dashboard...</p>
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

  const stats = [
    {
      label: "Total Services",
      value: dashboard?.totalServices ?? 0,
      icon: <FaTools className="text-primary fs-3" />,
      bg: "bg-primary-subtle",
    },
    {
      label: "Active Services",
      value: dashboard?.activeServices ?? 0,
      icon: <FaCheckCircle className="text-success fs-3" />,
      bg: "bg-success-subtle",
    },
    {
      label: "Pending Requests",
      value: dashboard?.pendingBookings ?? 0,
      icon: <FaClock className="text-warning fs-3" />,
      bg: "bg-warning-subtle",
    },
    {
      label: "Accepted Bookings",
      value: dashboard?.acceptedBookings ?? 0,
      icon: <FaHandshake className="text-info fs-3" />,
      bg: "bg-info-subtle",
    },
    {
      label: "Completed Bookings",
      value: dashboard?.completedBookings ?? 0,
      icon: <FaFlagCheckered className="text-success fs-3" />,
      bg: "bg-success-subtle",
    },
    {
      label: "Rejected Bookings",
      value: dashboard?.rejectedBookings ?? 0,
      icon: <FaTimesCircle className="text-danger fs-3" />,
      bg: "bg-danger-subtle",
    },
  ];

  const recentBookings = dashboard?.recentBookings || [];

  return (
    <div>
      {/* Header Banner */}
      <div className="card border-0 shadow-sm mb-4 bg-success text-white">
        <div className="card-body d-flex flex-wrap justify-content-between align-items-center gap-3 p-4">
          <div>
            <h3 className="fw-bold mb-1">
              Welcome, {dashboard?.businessName || "Service Provider"}
            </h3>
            <div className="d-flex align-items-center gap-2">
              <span
                className={`badge ${
                  dashboard?.verified ? "bg-warning text-dark" : "bg-light text-dark"
                }`}
              >
                {dashboard?.verified ? "Verified Provider" : "Pending Verification"}
              </span>
              <small className="opacity-75">
                Manage your agricultural services & farmer bookings
              </small>
            </div>
          </div>
          <Link to="/provider/add-service" className="btn btn-warning fw-semibold">
            <FaPlusCircle className="me-2" />
            Add New Service
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="row g-3 mb-4">
        {stats.map((item) => (
          <div className="col-sm-6 col-lg-4 col-xl-2" key={item.label}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body d-flex flex-column justify-content-between">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div className={`p-2 rounded ${item.bg}`}>{item.icon}</div>
                  <h3 className="fw-bold mb-0">{item.value}</h3>
                </div>
                <small className="text-muted fw-semibold">{item.label}</small>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white d-flex justify-content-between align-items-center py-3">
          <h5 className="fw-bold mb-0 text-success">Recent Booking Requests</h5>
          <Link to="/provider/BookingRequest" className="btn btn-sm btn-outline-success">
            Manage All
          </Link>
        </div>
        <div className="card-body p-0">
          {recentBookings.length === 0 ? (
            <div className="text-center py-4 text-muted">
              No recent booking requests yet.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Booking ID</th>
                    <th>Farmer</th>
                    <th>Service</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                    <th>Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((b) => (
                    <tr key={b.bookingId}>
                      <td className="fw-semibold">#{b.bookingId}</td>
                      <td>
                        <div>{b.farmerName}</div>
                        <small className="text-muted">{b.mobile}</small>
                      </td>
                      <td>{b.serviceName}</td>
                      <td>
                        {b.bookingDate} <small className="text-muted">{b.bookingTime}</small>
                      </td>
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

export default ProviderDashboard;
