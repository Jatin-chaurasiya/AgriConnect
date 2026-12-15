import React, { useEffect } from "react";
import { useAdmin } from "../../Hooks/useAdmin";

const AdminReports = () => {
  const { state, fetchDashboard } = useAdmin();
  const { dashboard, loading, error } = state;

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" />
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  const totalUsers = dashboard?.totalRegisteredUsers || 0;
  const totalFarmers = dashboard?.totalFarmers || 0;
  const totalProviders = dashboard?.totalServiceProviders || 0;
  const totalServices = dashboard?.totalServices || 0;
  const activeServices = dashboard?.activeServices || 0;
  const totalBookings = dashboard?.totalBookings || 0;
  const pendingBookings = dashboard?.pendingBookings || 0;
  const completedBookings = dashboard?.completedBookings || 0;

  const pct = (part, whole) =>
    whole > 0 ? Math.round((part / whole) * 100) : 0;

  return (
    <div>
      <h3 className="fw-bold mb-1">Reports & Analytics</h3>
      <p className="text-muted mb-4">
        Live platform ratios calculated directly from AgriConnect database records
      </p>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white fw-bold py-3">
              User Base Breakdown
            </div>
            <div className="card-body">
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>Farmers ({totalFarmers})</span>
                  <span>{pct(totalFarmers, totalUsers)}%</span>
                </div>
                <div className="progress" style={{ height: 10 }}>
                  <div
                    className="progress-bar bg-success"
                    style={{ width: `${pct(totalFarmers, totalUsers)}%` }}
                  />
                </div>
              </div>

              <div className="mb-2">
                <div className="d-flex justify-content-between mb-1">
                  <span>Service Providers ({totalProviders})</span>
                  <span>{pct(totalProviders, totalUsers)}%</span>
                </div>
                <div className="progress" style={{ height: 10 }}>
                  <div
                    className="progress-bar bg-primary"
                    style={{ width: `${pct(totalProviders, totalUsers)}%` }}
                  />
                </div>
              </div>
              <small className="text-muted">
                Total Registered Accounts: {totalUsers}
              </small>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white fw-bold py-3">
              Services & Bookings Health
            </div>
            <div className="card-body">
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>
                    Active Services ({activeServices} / {totalServices})
                  </span>
                  <span>{pct(activeServices, totalServices)}%</span>
                </div>
                <div className="progress" style={{ height: 10 }}>
                  <div
                    className="progress-bar bg-success"
                    style={{ width: `${pct(activeServices, totalServices)}%` }}
                  />
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span>
                    Completed Bookings ({completedBookings} / {totalBookings})
                  </span>
                  <span>{pct(completedBookings, totalBookings)}%</span>
                </div>
                <div className="progress" style={{ height: 10 }}>
                  <div
                    className="progress-bar bg-info"
                    style={{ width: `${pct(completedBookings, totalBookings)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between mb-1">
                  <span>
                    Pending Bookings ({pendingBookings} / {totalBookings})
                  </span>
                  <span>{pct(pendingBookings, totalBookings)}%</span>
                </div>
                <div className="progress" style={{ height: 10 }}>
                  <div
                    className="progress-bar bg-warning"
                    style={{ width: `${pct(pendingBookings, totalBookings)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
