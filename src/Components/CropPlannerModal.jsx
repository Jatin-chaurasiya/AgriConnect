import React, { useState, useEffect } from "react";

const CropPlannerModal = ({
  show,
  selectedCrop,
  loading,
  onClose,
  onSubmit,
}) => {
  const [landArea, setLandArea] = useState("");
  const [budget, setBudget] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (show) {
      setLandArea("");
      setBudget("");
      setErrors({});
    }
  }, [show, selectedCrop]);

  if (!show || !selectedCrop) return null;

  const validate = () => {
    const newErrors = {};
    const parsedArea = Number(landArea);
    const parsedBudget = Number(budget);

    if (!landArea.toString().trim()) {
      newErrors.landArea = "Land area is required.";
    } else if (Number.isNaN(parsedArea) || parsedArea <= 0) {
      newErrors.landArea = "Land area must be greater than zero.";
    }

    if (!budget.toString().trim()) {
      newErrors.budget = "Available budget is required.";
    } else if (Number.isNaN(parsedBudget) || parsedBudget <= 0) {
      newErrors.budget = "Available budget must be greater than zero.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    if (!validate()) return;
    onSubmit(selectedCrop, Number(landArea), Number(budget));
  };

  return (
    <div
      className="modal fade show"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cropPlannerModalTitle"
      style={{
        display: "block",
        background: "rgba(0, 0, 0, 0.6)",
        zIndex: 1055,
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
          <div
            className="modal-header text-white"
            style={{ backgroundColor: "#2D5016" }}
          >
            <h5 className="modal-title fw-bold" id="cropPlannerModalTitle">
              🌾 Generate Personalized Crop Plan
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label="Close"
              onClick={onClose}
              disabled={loading}
            />
          </div>

          <form onSubmit={handleFormSubmit} noValidate>
            <div className="modal-body p-4">
              <div
                className="p-3 rounded-3 mb-4 d-flex align-items-center justify-content-between"
                style={{
                  backgroundColor: "#eef8f1",
                  border: "1px solid #c9e6d1",
                }}
              >
                <div>
                  <small className="text-muted d-block">Selected Crop</small>
                  <strong className="fs-5" style={{ color: "#2D5016" }}>
                    {selectedCrop}
                  </strong>
                </div>
                <span className="badge bg-success px-3 py-2">Selected</span>
              </div>

              <div className="mb-3">
                <label
                  htmlFor="plannerLandArea"
                  className="form-label fw-semibold"
                >
                  Land Area (acres) <span className="text-danger">*</span>
                </label>
                <input
                  id="plannerLandArea"
                  type="number"
                  step="any"
                  min="0.01"
                  className={`form-control ${errors.landArea ? "is-invalid" : ""}`}
                  placeholder="e.g., 2.5"
                  value={landArea}
                  onChange={(e) => {
                    setLandArea(e.target.value);
                    if (errors.landArea) {
                      setErrors((prev) => ({ ...prev, landArea: undefined }));
                    }
                  }}
                  disabled={loading}
                />
                {errors.landArea && (
                  <div className="invalid-feedback">{errors.landArea}</div>
                )}
              </div>

              <div className="mb-2">
                <label
                  htmlFor="plannerBudget"
                  className="form-label fw-semibold"
                >
                  Available Budget (INR ₹) <span className="text-danger">*</span>
                </label>
                <input
                  id="plannerBudget"
                  type="number"
                  step="any"
                  min="1"
                  className={`form-control ${errors.budget ? "is-invalid" : ""}`}
                  placeholder="e.g., 50000"
                  value={budget}
                  onChange={(e) => {
                    setBudget(e.target.value);
                    if (errors.budget) {
                      setErrors((prev) => ({ ...prev, budget: undefined }));
                    }
                  }}
                  disabled={loading}
                />
                {errors.budget && (
                  <div className="invalid-feedback">{errors.budget}</div>
                )}
              </div>
            </div>

            <div className="modal-footer bg-light px-4 py-3">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn text-white fw-semibold px-4"
                style={{ backgroundColor: "#2D5016" }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                      aria-hidden="true"
                    />
                    Generating Plan...
                  </>
                ) : (
                  "Generate Plan"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CropPlannerModal;

