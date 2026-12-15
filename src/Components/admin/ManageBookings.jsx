import React, { useEffect, useState } from "react";
import { useAdmin } from "../../Hooks/useAdmin";
import ReasonModal from "../common/ReasonModal";

const BOOKING_STATUSES = ["", "PENDING", "ACCEPTED", "REJECTED", "COMPLETED", "CANCELLED"];

const ManageBookings = () => {
  const { state, fetchBookings, cancelBooking } = useAdmin();
  const { bookingsPage, loading, error } = state;

  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(0);
  const [cancelTarget, setCancelTarget] = useState(null);

  const loadBookings = (sf = statusFilter, p = page) => {
    fetchBookings(sf || null, p, 10);
  };

  useEffect(() => {
    loadBookings(statusFilter, page);
  }, [statusFilter, page]);

  const handleCancelConfirm = async (reason) => {
    await cancelBooking(cancelTarget.bookingId, reason);
    loadBookings(statusFilter, page);
  };

  const bookings = bookingsPage?.content || [];
  const totalPages = bookingsPage?.totalPages || 0;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h3 className="fw-bold mb-0">Manage Platform Bookings</h3>
        <select
          className="form-select"
          style={{ width: 200 }}
          value={statusFilter}
          onChange={(e) => {
            setPage(0);
            setStatusFilter(e.target.value);
          }}
        >
          <option value="">All Statuses</option>
          {BOOKING_STATUSES.filter(Boolean).map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card border-0 shadow-sm">
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-success" />
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-5 text-muted">No bookings found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Farmer</th>
                    <th>Service</th>
                    <th>Service Provider</th>
                    <th>Booking Date</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.bookingId}>
                      <td className="fw-semibold">#{b.bookingId}</td>
                      <td>
                        <div>{b.farmerName}</div>
                        <small className="text-muted">{b.farmerEmail}</small>
                      </td>
                      <td>{b.serviceName}</td>
                      <td>{b.providerBusinessName}</td>
                      <td>
                        <div>{b.bookingDate}</div>
                        <small className="text-muted">{b.bookingTime}</small>
                      </td>
                      <td>
                        ₹{b.price}/{b.unit}
                      </td>
                      <td>
                        <span className="badge bg-success-subtle text-success">
                          {b.paymentStatus || "N/A"}
                        </span>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{b.status}</span>
                        {b.rejectionReason && (
                          <div className="small text-muted mt-1">
                            {b.rejectionReason}
                          </div>
                        )}
                      </td>
                      <td>
                        {(b.status === "PENDING" || b.status === "ACCEPTED") && (
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setCancelTarget(b)}
                          >
                            Cancel Booking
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

      {/* Cancel Booking Reason Modal */}
      <ReasonModal
        isOpen={!!cancelTarget}
        title="Cancel Booking"
        description={`Cancelling Booking #${cancelTarget?.bookingId} (${cancelTarget?.serviceName}) will notify both the Farmer and Service Provider.`}
        reasonLabel="Cancellation Reason"
        confirmText="Confirm Booking Cancellation"
        confirmVariant="danger"
        onConfirm={handleCancelConfirm}
        onClose={() => setCancelTarget(null)}
      />
    </div>
  );
};

export default ManageBookings;
