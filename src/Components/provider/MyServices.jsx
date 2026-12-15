import React, { useState } from "react";
import { Link } from "react-router-dom";
import useProviderService from "../../Hooks/useProviderService";
import { useServiceProvider } from "../../Hooks/useServiceProvider";
import { FaPlusCircle, FaEdit, FaTrash, FaSearch, FaEye } from "react-icons/fa";
import ReasonModal from "../common/ReasonModal";

const MyServices = () => {
  const {
    state,
    getMyServices,
    updateService,
    deleteService,
    searchService,
    changePage,
  } = useProviderService();
  const { toggleService } = useServiceProvider();

  const [searchInput, setSearchInput] = useState("");
  const [editingService, setEditingService] = useState(null);
  const [detailService, setDetailService] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { services = [], loading, currentPage, totalPages } = state;

  const handleSearch = (e) => {
    e.preventDefault();
    searchService(searchInput);
  };

  const handleToggleAvailability = async (service) => {
    const ok = await toggleService(service.id, {
      availability: !service.availability,
    });
    if (ok) {
      getMyServices(currentPage, state.keyword);
    }
  };

  const handleDeleteConfirm = async (reason) => {
    await deleteService(deleteTarget.id, reason);
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    const ok = await updateService(editingService.id, {
      serviceName: editingService.serviceName,
      category: editingService.category,
      description: editingService.description,
      price: Number(editingService.price),
      unit: editingService.unit,
      district: editingService.district,
      experience: editingService.experience,
      imageUrl: editingService.imageUrl,
      availability: editingService.availability,
    });
    if (ok) {
      setEditingService(null);
    }
  };

  return (
    <div>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <h3 className="fw-bold text-success mb-0">My Agricultural Services</h3>
        <Link to="/provider/add-service" className="btn btn-success">
          <FaPlusCircle className="me-2" />
          Add New Service
        </Link>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="input-group mb-4" style={{ maxWidth: 420 }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search your services..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button className="btn btn-outline-success" type="submit">
          <FaSearch />
        </button>
      </form>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-success" />
        </div>
      ) : services.length === 0 ? (
        <div className="card border-0 shadow-sm p-5 text-center text-muted">
          No services found. Click &ldquo;Add New Service&rdquo; to publish one.
        </div>
      ) : (
        <div className="row g-3">
          {services.map((service) => (
            <div className="col-md-6 col-xl-4" key={service.id}>
              <div className="card border-0 shadow-sm h-100">
                {service.imageUrl && (
                  <img
                    src={service.imageUrl}
                    alt={service.serviceName}
                    className="card-img-top"
                    style={{ height: 170, objectFit: "cover" }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="fw-bold mb-0">{service.serviceName}</h5>
                    <span
                      className={`badge ${
                        service.availability ? "bg-success" : "bg-secondary"
                      }`}
                    >
                      {service.availability ? "Available" : "Unavailable"}
                    </span>
                  </div>
                  <small className="text-muted mb-2">
                    {service.category} • {service.district}
                  </small>
                  <p className="small text-secondary flex-grow-1">
                    {service.description}
                  </p>
                  <div className="fw-bold text-success mb-3">
                    ₹{service.price} / {service.unit}
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => setDetailService(service)}
                    >
                      <FaEye className="me-1" /> View
                    </button>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => setEditingService({ ...service })}
                    >
                      <FaEdit className="me-1" /> Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline-warning"
                      onClick={() => handleToggleAvailability(service)}
                    >
                      {service.availability ? "Deactivate" : "Activate"}
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger ms-auto"
                      onClick={() => setDeleteTarget(service)}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center gap-2 mt-4">
          <button
            className="btn btn-sm btn-outline-success"
            disabled={currentPage === 0}
            onClick={() => changePage(currentPage - 1)}
          >
            Previous
          </button>
          <span className="align-self-center small">
            Page {currentPage + 1} of {totalPages}
          </span>
          <button
            className="btn btn-sm btn-outline-success"
            disabled={currentPage + 1 >= totalPages}
            onClick={() => changePage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Service Details Modal */}
      {detailService && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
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
                <p><strong>Experience:</strong> {detailService.experience || "—"}</p>
                <p>
                  <strong>Availability:</strong>{" "}
                  {detailService.availability ? "Available" : "Unavailable"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingService && (
        <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog modal-lg">
            <form className="modal-content" onSubmit={handleEditSave}>
              <div className="modal-header">
                <h5 className="modal-title fw-bold">Edit Service</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setEditingService(null)}
                />
              </div>
              <div className="modal-body row g-3">
                <div className="col-md-6">
                  <label className="form-label">Service Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editingService.serviceName || ""}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        serviceName: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Category</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editingService.category || ""}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        category: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Price (INR)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={editingService.price ?? ""}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        price: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">Unit</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editingService.unit || ""}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        unit: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-md-4">
                  <label className="form-label">District</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editingService.district || ""}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        district: e.target.value,
                      })
                    }
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={editingService.description || ""}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        description: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditingService(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-success">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Own Service Modal */}
      <ReasonModal
        isOpen={!!deleteTarget}
        title="Delete My Service"
        description={`Are you sure you want to delete "${deleteTarget?.serviceName}"?`}
        reasonLabel="Deletion Reason"
        placeholder="Optional reason for removing this service..."
        confirmText="Delete Service"
        confirmVariant="danger"
        required={false}
        onConfirm={handleDeleteConfirm}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default MyServices;
