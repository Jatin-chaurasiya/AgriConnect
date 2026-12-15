import React, { useEffect, useState } from "react";
import { useAdmin } from "../../Hooks/useAdmin";
import { FaSearch } from "react-icons/fa";
import ReasonModal from "../common/ReasonModal";

const ManageUsers = () => {
  const { state, fetchFarmers, toggleFarmerStatus, fetchFarmerBookings } = useAdmin();
  const { farmersPage, loading, error } = state;

  const [keyword, setKeyword] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [page, setPage] = useState(0);
  const [selectedFarmer, setSelectedFarmer] = useState(null);
  const [farmerBookings, setFarmerBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [deactivateTarget, setDeactivateTarget] = useState(null);

  const loadFarmers = (p = page, kw = keyword, af = activeFilter) => {
    const activeParam = af === "" ? null : af === "true";
    fetchFarmers(kw, activeParam, p, 10);
  };

  useEffect(() => {
    loadFarmers(page, keyword, activeFilter);
  }, [page, activeFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    loadFarmers(0, keyword, activeFilter);
  };

  const handleActivate = async (farmer) => {
    if (!window.confirm(`Activate Farmer account "${farmer.username}"?`)) return;
    await toggleFarmerStatus(farmer.farmerId, true, "");
    loadFarmers(page, keyword, activeFilter);
  };

  const handleDeactivateConfirm = async (reason) => {
    await toggleFarmerStatus(deactivateTarget.farmerId, false, reason);
    loadFarmers(page, keyword, activeFilter);
  };

  const handleViewDetails = async (farmer) => {
    setSelectedFarmer(farmer);
    setBookingsLoading(true);
    try {
      const data = await fetchFarmerBookings(farmer.farmerId, 0, 10);
      setFarmerBookings(data.content || []);
    } catch {
      setFarmerBookings([]);
    } finally {
      setBookingsLoading(false);
    }
  };

  const farmers = farmersPage?.content || [];
  const totalPages = farmersPage?.totalPages || 0;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h3 className="fw-bold mb-0">Manage Farmers</h3>
        <div className="d-flex flex-wrap gap-2">
          <select
            className="form-select"
            style={{ width: 160 }}
            value={activeFilter}
            onChange={(e) => {
              setPage(0);
              setActiveFilter(e.target.value);
            }}
          >
            <option value="">All Status</option>
            <option value="true">ACTIVE</option>
            <option value="false">INACTIVE</option>
          </select>
          <form onSubmit={handleSearch} className="input-group" style={{ width: 290 }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search by name or email..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button className="btn btn-success" type="submit">
              <FaSearch />
            </button>
          </form>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" />
            </div>
          ) : farmers.length === 0 ? (
            <div className="text-center py-5 text-muted">No farmers found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Farmer Name</th>
                    <th>Email</th>
                    <th>Registration Date</th>
                    <th>Bookings</th>
                    <th>Account Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {farmers.map((f) => (
                    <tr key={f.farmerId}>
                      <td>#{f.farmerId}</td>
                      <td className="fw-semibold">{f.username}</td>
                      <td>{f.email}</td>
                      <td>
                        {f.createdAt
                          ? new Date(f.createdAt).toLocaleDateString()
                          : "—"}
                      </td>
                      <td>{f.totalBookings}</td>
                      <td>
                        <span
                          className={`badge ${
                            f.active ? "bg-success" : "bg-danger"
                          }`}
                        >
                          {f.active ? "ACTIVE" : "INACTIVE"}
                        </span>
                      </td>
                      <td className="d-flex flex-wrap gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleViewDetails(f)}
                        >
                          View Details
                        </button>
                        {f.active ? (
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setDeactivateTarget(f)}
                          >
                            Deactivate
                          </button>
                        ) : (
                          <button
                            className="btn btn-sm btn-outline-success"
                            onClick={() => handleActivate(f)}
                          >
                            Activate
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="d-flex justify-content-center gap-2 mt-4">
          <button
            className="btn btn-sm btn-outline-dark"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span className="align-self-center small">
            Page {page + 1} of {totalPages}
          </span>
          <button
            className="btn btn-sm btn-outline-dark"
            disabled={page + 1 >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Farmer Details & Bookings Modal */}
      {selectedFarmer && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  Farmer Details — {selectedFarmer.username}
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setSelectedFarmer(null)}
                />
              </div>
              <div className="modal-body">
                <div className="row g-2 mb-3 small">
                  <div className="col-md-6">
                    <strong>Email:</strong> {selectedFarmer.email}
                  </div>
                  <div className="col-md-3">
                    <strong>Language:</strong> {selectedFarmer.language}
                  </div>
                  <div className="col-md-3">
                    <strong>Status:</strong>{" "}
                    <span
                      className={`badge ${
                        selectedFarmer.active ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {selectedFarmer.active ? "ACTIVE" : "INACTIVE"}
                    </span>
                  </div>
                  {selectedFarmer.deactivationReason && (
                    <div className="col-12 text-danger">
                      <strong>Deactivation Reason:</strong>{" "}
                      {selectedFarmer.deactivationReason}
                    </div>
                  )}
                </div>

                <h6 className="fw-bold">Booking History</h6>
                {bookingsLoading ? (
                  <div className="text-center py-4">
                    <div className="spinner-border text-success" />
                  </div>
                ) : farmerBookings.length === 0 ? (
                  <p className="text-muted text-center mb-0">
                    No bookings found for this farmer.
                  </p>
                ) : (
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Service</th>
                        <th>Provider</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {farmerBookings.map((b) => (
                        <tr key={b.bookingId}>
                          <td>#{b.bookingId}</td>
                          <td>{b.serviceName}</td>
                          <td>{b.providerBusinessName}</td>
                          <td>{b.bookingDate}</td>
                          <td>
                            <span className="badge bg-secondary">{b.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Deactivate Farmer Reason Modal */}
      <ReasonModal
        isOpen={!!deactivateTarget}
        title="Deactivate Farmer"
        description={`Please provide a reason for deactivating ${deactivateTarget?.username}'s Farmer account.`}
        reasonLabel="Deactivation Reason"
        confirmText="Deactivate"
        confirmVariant="danger"
        onConfirm={handleDeactivateConfirm}
        onClose={() => setDeactivateTarget(null)}
      />
    </div>
  );
};

export default ManageUsers;
