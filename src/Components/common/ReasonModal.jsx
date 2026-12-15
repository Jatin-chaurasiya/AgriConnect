import React, { useEffect, useState } from "react";

const ReasonModal = ({
  isOpen,
  title,
  description,
  reasonLabel = "Reason",
  placeholder = "Enter a clear reason...",
  confirmText = "Confirm",
  confirmVariant = "danger",
  required = true,
  maxLength = 500,
  onConfirm,
  onClose,
}) => {
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setReason("");
      setError(null);
      setSubmitting(false);
    }
  }, [isOpen, title]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const trimmed = reason.trim();
    if (required && !trimmed) {
      setError("Please provide a reason before continuing.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await onConfirm(trimmed);
      onClose();
    } catch (err) {
      setError(err?.message || "Operation failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.55)", zIndex: 1060 }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <form className="modal-content shadow" onSubmit={handleSubmit}>
          <div className="modal-header">
            <h5 className="modal-title fw-bold">{title}</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              disabled={submitting}
            />
          </div>
          <div className="modal-body">
            {description && (
              <p className="text-muted small mb-3">{description}</p>
            )}
            <label className="form-label fw-semibold">
              {reasonLabel} {required && <span className="text-danger">*</span>}
            </label>
            <textarea
              className="form-control"
              rows={3}
              maxLength={maxLength}
              placeholder={placeholder}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              disabled={submitting}
            />
            <div className="d-flex justify-content-between mt-1">
              <small className="text-muted">
                {required ? "Required" : "Optional"}
              </small>
              <small className="text-muted">
                {reason.length}/{maxLength}
              </small>
            </div>
            {error && (
              <div className="alert alert-danger py-2 mt-3 mb-0 small">
                {error}
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={submitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`btn btn-${confirmVariant}`}
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Processing...
                </>
              ) : (
                confirmText
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReasonModal;
