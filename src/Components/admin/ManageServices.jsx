import React, { useEffect, useState } from "react";
import { useAdmin } from "../../Hooks/useAdmin";
import { FaSearch } from "react-icons/fa";
import ReasonModal from "../common/ReasonModal";

const ManageServices = () => {
  const {
    state,
    fetchServices,
    disableService,
    enableService,
    deleteServiceByAdmin,
  } = useAdmin();
  const { servicesPage, loading, error } = state;

  const [keyword, setKeyword] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(0);
  const [detailService, setDetailService] = useState(null);
  const [modalAction, setModalAction] = useState(null); // { type: "disable" | "delete", service }

  const loadServices = (p = page, kw = keyword, sf = statusFilter) => {
    const statusParam = sf === "" ? null : sf === "true";
    fetchServices(kw, statusParam, null, false, p, 10);
  };

  useEffect(() => {
    loadServices(page, keyword, statusFilter);
  }, [page, statusFilter]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    loadServices(0, keyword, statusFilter);
  };

  const handleEnable = async (service) => {
    if (!window.confirm(`Enable "${service.serviceName}" for Farmer bookings?`)) return;
    const ok = await enableService(service.serviceId);
    if (ok) loadServices();
  };

  const handleModalConfirm = async (reason) => {
    if (modalAction.type === "disable") {
      await disableService(modalAction.service.serviceId, reason);
    } else if (modalAction.type === "delete") {
      await deleteServiceByAdmin(modalAction.service.serviceId, reason);
    }
    loadServices();
  };

  const services = servicesPage?.content || [];
  const totalPages = servicesPage?.totalPages || 0;

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h3 className="fw-bold mb-0">Manage Platform Services</h3>
        <div className="d-flex flex-wrap gap-2">
          <select
            className="form-select"
            style={{ width: 160 }}
            value={statusFilter}
            onChange={(e) => {
              setPage(0);
              setStatusFilter(e.target.value);
            }}
          >
            <option value="">All Status</option>
            <option value="true">AVAILABLE</option>
            <option value="false">DISABLED</option>
          </select>
          <form onSubmit={handleSearch} className="input-group" style={{ width: 280 }}>
            <input
              type="text"
              className="form-control"
              placeholder="Search service, category, district..."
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
          ) : services.length === 0 ? (
            <div className="text-center py-5 text-muted">No services found.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Image</th>
                    <th>Service Name</th>
                    <th>Category</th>
                    <th>Provider</th>
                    <th>Price</th>
                    <th>District</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((s) => {
                    const statusLabel = s.deleted
                      ? "DELETED"
                      : s.status
                      ? "AVAILABLE"
                      : "DISABLED";
                    const badgeClass = s.deleted
                      ? "bg-dark"
                      : s.status
                      ? "bg-success"
                      : "bg-danger";

                    return (
                      <tr key={s.serviceId}>
                        <td>
                          {s.imageUrl ? (
                            <img
                              src={s.imageUrl}
                              alt={s.serviceName}
                              className="rounded"
                              style={{ width: 48, height: 48, objectFit: "cover" }}
                            />
                          ) : (
                            <div
                              className="bg-light rounded d-flex align-items-center justify-content-center text-muted small"
                              style={{ width: 48, height: 48 }}
                            >
                              N/A
                            </div>
                          )}
                        </td>
                        <td className="fw-semibold">{s.serviceName}</td>
                        <td>{s.category}</td>
                        <td>
                          <div>{s.providerBusinessName}</div>
                          <small className="text-muted">{s.providerEmail}</small>
                        </td>
                        <td>
                          ₹{s.price} / {s.unit}
                        </td>
                        <td>{s.district}</td>
                        <td>
                          <span className={`badge ${badgeClass}`}>
                            {statusLabel}
                          </span>
                        </td>
                        <td className="d-flex flex-wrap gap-1">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => setDetailService(s)}
                          >
                            View
                          </button>
                          {!s.deleted &&
                            (s.status ? (
                              <button
                                className="btn btn-sm btn-outline-warning"
                                onClick={() =>
                                  setModalAction({ type: "disable", service: s })
                                }
                              >
                                Disable
                              </button>
                            ) : (
                              <button
                                className="btn btn-sm btn-outline-success"
                                onClick={() => handleEnable(s)}
                              >
                                Enable
                              </button>
                            ))}
                          {!s.deleted && (
                            <button
                              className="btn btn-sm btn-outline-danger"
                              onClick={() =>
                                setModalAction({ type: "delete", service: s })
                              }
                            >
                              Delete
                            </button>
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

      {/* Service Details Modal */}
      {detailService && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title fw-bold">{detailService.serviceName}</h5>
                <button
                  className="btn-close"
                  onClick={() => setDetailService(null)}
                />
              </div>
              <div className="modal-body small">
                <p><strong>Category:</strong> {detailService.category}</p>
                <p><strong>Description:</strong> {detailService.description || "—"}</p>
                <p><strong>Price:</strong> ₹{detailService.price} / {detailService.unit}</p>
                <p><strong>District:</strong> {detailService.district}</p>
                <p>
                  <strong>Provider:</strong> {detailService.providerBusinessName} ({detailService.providerEmail})
                </p>
                {detailService.disabledReason && (
                  <div className="alert alert-warning py-2">
                    <strong>Disabled Reason:</strong> {detailService.disabledReason}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Disable / Delete Reason Modal */}
      <ReasonModal
        isOpen={!!modalAction}
        title={
          modalAction?.type === "disable" ? "Disable Service" : "Delete Service"
        }
        description={
          modalAction?.type === "disable"
            ? "This service will no longer be available for new Farmer bookings."
            : `Are you sure you want to remove "${modalAction?.service?.serviceName}" from AgriConnect?`
        }
        reasonLabel={
          modalAction?.type === "disable"
            ? "Reason for disabling"
            : "Deletion Reason"
        }
        confirmText={
          modalAction?.type === "disable" ? "Disable Service" : "Delete Service"
        }
        confirmVariant={modalAction?.type === "disable" ? "warning" : "danger"}
        onConfirm={handleModalConfirm}
        onClose={() => setModalAction(null)}
      />
    </div>
  );
};

export default ManageServices;
