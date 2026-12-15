import React, { useEffect, useState } from "react";
import { useAdmin } from "../../Hooks/useAdmin";
import { FaSearch } from "react-icons/fa";
import ReasonModal from "../common/ReasonModal";

const VERIFICATION_BADGE = {
  VERIFIED: "bg-success",
  PENDING: "bg-warning text-dark",
  REJECTED: "bg-danger",
};

const ManageProviders = () => {
  const {
    state,
    fetchProviders,
    verifyProvider,
    rejectProvider,
    activateProvider,
    deactivateProvider,
    fetchProviderServices,
    fetchProviderActivity,
  } = useAdmin();
  const { providersPage, loading, error } = state;

  const [keyword, setKeyword] = useState("");
  const [verificationFilter, setVerificationFilter] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [page, setPage] = useState(0);
  const [detailModal, setDetailModal] = useState(null);
  const [modalAction, setModalAction] = useState(null); // { type: "reject" | "deactivate", provider }

  const loadProviders = (
    p = page,
    kw = keyword,
    vf = verificationFilter,
    af = activeFilter
  ) => {
    const activeParam = af === "" ? null : af === "true";
    fetchProviders(kw, vf || null, activeParam, p, 10);
  };

  useEffect(() => {
    loadProviders(page, keyword, verificationFilter, activeFilter);
  }, [page, verificationFilter, activeFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    loadProviders(0, keyword, verificationFilter, activeFilter);
  };

  const handleVerify = async (provider) => {
    if (!window.confirm(`Verify Service Provider "${provider.businessName}"?`)) return;
    const ok = await verifyProvider(provider.providerId);
    if (ok) loadProviders();
  };

  const handleActivate = async (provider) => {
    if (!window.confirm(`Activate Service Provider "${provider.businessName}"?`)) return;
    const ok = await activateProvider(provider.providerId);
    if (ok) loadProviders();
  };

  const handleModalConfirm = async (reason) => {
    if (modalAction.type === "reject") {
      await rejectProvider(modalAction.provider.providerId, reason);
    } else if (modalAction.type === "deactivate") {
      await deactivateProvider(modalAction.provider.providerId, reason);
    }
    loadProviders();
  };

  const handleOpenDetails = async (provider) => {
    try {
      const [activity, servicesPage] = await Promise.all([
        fetchProviderActivity(provider.providerId),
        fetchProviderServices(provider.providerId, 0, 10),
      ]);
      setDetailModal({
        provider,
        activity,
        services: servicesPage.content || [],
      });
    } catch {
      setDetailModal(null);
    }
  };

  const providers = providersPage?.content || [];
  const totalPages = providersPage?.totalPages || 0;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h3 className="fw-bold mb-0">Manage Service Providers</h3>
        <div className="d-flex flex-wrap gap-2">
          <select
            className="form-select"
            style={{ width: 170 }}
            value={verificationFilter}
            onChange={(e) => {
              setPage(0);
              setVerificationFilter(e.target.value);
            }}
          >
            <option value="">All Verification</option>
            <option value="PENDING">PENDING</option>
            <option value="VERIFIED">VERIFIED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
          <select
            className="form-select"
            style={{ width: 150 }}
            value={activeFilter}
            onChange={(e) => {
              setPage(0);
              setActiveFilter(e.target.value);
            }}
          >
            <option value="">All Accounts</option>
            <option value="true">ACTIVE</option>
            <option value="false">INACTIVE</option>
          </select>
          <form onSubmit={handleSearch} className="input-group" style={{ width: 260 }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search name, email, phone..."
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
          ) : providers.length === 0 ? (
            <div className="text-center py-5 text-muted">No providers found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>ID</th>
                    <th>Provider Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Registered</th>
                    <th>Verification</th>
                    <th>Account</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {providers.map((p) => {
                    const vStatus =
                      p.verificationStatus || (p.verified ? "VERIFIED" : "PENDING");
                    return (
                      <tr key={p.providerId}>
                        <td>#{p.providerId}</td>
                        <td>
                          <div className="fw-semibold">{p.businessName}</div>
                          <small className="text-muted">{p.username}</small>
                        </td>
                        <td>{p.email}</td>
                        <td>{p.phone}</td>
                        <td>
                          {p.createdAt
                            ? new Date(p.createdAt).toLocaleDateString()
                            : "—"}
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              VERIFICATION_BADGE[vStatus] || "bg-secondary"
                            }`}
                          >
                            {vStatus}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge ${
                              p.accountActive ? "bg-success" : "bg-danger"
                            }`}
                          >
                            {p.accountActive ? "ACTIVE" : "INACTIVE"}
                          </span>
                        </td>
                        <td className="d-flex flex-wrap gap-1">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleOpenDetails(p)}
                          >
                            Details
                          </button>

                          {vStatus !== "VERIFIED" && (
                            <button
                              className="btn btn-sm btn-outline-success"
                              onClick={() => handleVerify(p)}
                            >
                              Verify
                            </button>
                          )}

                          {vStatus === "PENDING" && (
                            <button
                              className="btn btn-sm btn-outline-warning"
                              onClick={() =>
                                setModalAction({ type: "reject", provider: p })
                              }
                            >
                              Reject
                            </button>
                          )}

                          {p.accountActive ? (
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() =>
                                setModalAction({ type: "deactivate", provider: p })
                              }
                            >
                              Deactivate
                            </button>
                          ) : (
                            vStatus === "VERIFIED" && (
                              <button
                                className="btn btn-sm btn-outline-success"
                                onClick={() => handleActivate(p)}
                              >
                                Activate
                              </button>
                            )
                          )}
                        </td>
                      </tr>
                    );
                  })}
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

      {/* Provider Details Modal */}
      {detailModal && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">
                  {detailModal.provider.businessName} — Profile & Activity
                </h5>
                <button
                  className="btn-close"
                  onClick={() => setDetailModal(null)}
                />
              </div>
              <div className="modal-body">
                <div className="row g-2 mb-3 small">
                  <div className="col-md-6">
                    <strong>Owner:</strong> {detailModal.provider.username} ({detailModal.provider.email})
                  </div>
                  <div className="col-md-6">
                    <strong>Address:</strong> {detailModal.provider.address}
                  </div>
                  {detailModal.provider.rejectionReason && (
                    <div className="col-12 text-danger">
                      <strong>Rejection Reason:</strong> {detailModal.provider.rejectionReason}
                    </div>
                  )}
                  {detailModal.provider.deactivationReason && (
                    <div className="col-12 text-danger">
                      <strong>Deactivation Reason:</strong> {detailModal.provider.deactivationReason}
                    </div>
                  )}
                </div>

                <div className="row g-2 mb-3 text-center">
                  <div className="col-3">
                    <div className="p-2 bg-light rounded">
                      <div className="fw-bold">{detailModal.activity.pendingBookings}</div>
                      <small className="text-muted">Pending</small>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="p-2 bg-light rounded">
                      <div className="fw-bold">{detailModal.activity.acceptedBookings}</div>
                      <small className="text-muted">Accepted</small>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="p-2 bg-light rounded">
                      <div className="fw-bold">{detailModal.activity.completedBookings}</div>
                      <small className="text-muted">Completed</small>
                    </div>
                  </div>
                  <div className="col-3">
                    <div className="p-2 bg-light rounded">
                      <div className="fw-bold">{detailModal.activity.rejectedBookings}</div>
                      <small className="text-muted">Rejected</small>
                    </div>
                  </div>
                </div>

                <h6 className="fw-bold">Provider Services</h6>
                {detailModal.services.length === 0 ? (
                  <p className="text-muted small">No services listed.</p>
                ) : (
                  <ul className="list-group">
                    {detailModal.services.map((s) => (
                      <li
                        key={s.serviceId}
                        className="list-group-item d-flex justify-content-between align-items-center"
                      >
                        <span>
                          <strong>{s.serviceName}</strong> ({s.category}) — ₹{s.price}/{s.unit}
                        </span>
                        <span
                          className={`badge ${s.status ? "bg-success" : "bg-secondary"}`}
                        >
                          {s.status ? "AVAILABLE" : "DISABLED"}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reject / Deactivate Reason Modal */}
      <ReasonModal
        isOpen={!!modalAction}
        title={
          modalAction?.type === "reject"
            ? "Reject Service Provider Verification"
            : "Deactivate Service Provider"
        }
        description={
          modalAction?.type === "reject"
            ? `Provide a rejection reason for "${modalAction?.provider?.businessName}".`
            : `Provide a deactivation reason for "${modalAction?.provider?.businessName}".`
        }
        reasonLabel={
          modalAction?.type === "reject"
            ? "Rejection Reason"
            : "Deactivation Reason"
        }
        confirmText={
          modalAction?.type === "reject"
            ? "Confirm Rejection"
            : "Confirm Deactivation"
        }
        confirmVariant={modalAction?.type === "reject" ? "warning" : "danger"}
        onConfirm={handleModalConfirm}
        onClose={() => setModalAction(null)}
      />
    </div>
  );
};

export default ManageProviders;
