import React from "react";

const CULTIVATION_SECTIONS = [
  { key: "preparation", label: "Preparation", icon: "📋" },
  { key: "landPreparation", label: "Land Preparation", icon: "🚜" },
  { key: "sowing", label: "Sowing", icon: "🌱" },
  { key: "fertilizerManagement", label: "Fertilizer Management", icon: "🧪" },
  { key: "irrigationManagement", label: "Irrigation Management", icon: "💧" },
  { key: "weedManagement", label: "Weed Management", icon: "🌿" },
  {
    key: "pestAndDiseaseManagement",
    label: "Pest and Disease Management",
    icon: "🛡️",
  },
  { key: "harvesting", label: "Harvesting", icon: "🌾" },
];

const formatLabel = (key) =>
  key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]+/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase())
    .trim();

const formatCurrency = (value) => {
  if (value === null || value === undefined || value === "") return "N/A";
  if (typeof value === "number" && Number.isFinite(value)) {
    return `₹ ${value.toLocaleString("en-IN")}`;
  }
  const str = String(value).trim();
  return str.startsWith("₹") ? str : `₹ ${str}`;
};

const renderFlexibleValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return <p className="text-muted mb-0">Not specified.</p>;
  }

  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return <p className="mb-0 text-secondary">{String(value)}</p>;
  }

  if (Array.isArray(value)) {
    if (value.length === 0) {
      return <p className="text-muted mb-0">No details provided.</p>;
    }

    return (
      <ul className="mb-0 ps-3">
        {value.map((item, idx) => (
          <li key={idx} className="mb-1 text-secondary">
            {typeof item === "object" && item !== null ? (
              renderFlexibleValue(item)
            ) : (
              String(item)
            )}
          </li>
        ))}
      </ul>
    );
  }

  if (typeof value === "object") {
    const entries = Object.entries(value).filter(
      ([, v]) => v !== null && v !== undefined && v !== "",
    );

    if (entries.length === 0) {
      return <p className="text-muted mb-0">No details provided.</p>;
    }

    return (
      <div className="d-flex flex-column gap-2">
        {entries.map(([k, v]) => (
          <div key={k}>
            <strong className="text-dark d-block small">
              {formatLabel(k)}
            </strong>
            {renderFlexibleValue(v)}
          </div>
        ))}
      </div>
    );
  }

  return null;
};

const getSuitabilityBadgeClass = (suitability) => {
  const normalized = String(suitability || "").toLowerCase();
  if (normalized.includes("high") || normalized.includes("excellent")) {
    return "bg-success";
  }
  if (normalized.includes("moderate") || normalized.includes("medium")) {
    return "bg-warning text-dark";
  }
  if (normalized.includes("low") || normalized.includes("poor")) {
    return "bg-danger";
  }
  return "bg-primary";
};

const CropPlannerResult = ({
  cropPlanner,
  plannerInput,
  loading,
  error,
  pdfLoading,
  onRetry,
  onBack,
  onDownload,
}) => {
  if (loading) {
    return (
      <div className="card border-0 shadow-sm rounded-4 p-5 text-center my-4">
        <div
          className="spinner-border text-success mx-auto mb-3"
          role="status"
          style={{ width: "3rem", height: "3rem" }}
        >
          <span className="visually-hidden">Loading...</span>
        </div>
        <h4 className="fw-bold" style={{ color: "#2D5016" }}>
          Generating Your Personalized Crop Plan...
        </h4>
        <p className="text-muted mb-0">
          Analyzing your farm conditions, weather, land area, and budget.
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 text-center my-4">
        <div className="fs-1 mb-2">⚠️</div>
        <h4 className="fw-bold text-danger mb-2">
          Unable to Generate Crop Plan
        </h4>
        <p className="text-muted mb-4">{error}</p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <button
            type="button"
            className="btn text-white px-4"
            style={{ backgroundColor: "#2D5016" }}
            onClick={onRetry}
          >
            🔄 Retry
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary px-4"
            onClick={onBack}
          >
            ← Back to Crop Recommendations
          </button>
        </div>
      </div>
    );
  }

  if (!cropPlanner) {
    return (
      <div className="card border-0 shadow-sm rounded-4 p-5 text-center my-4">
        <div className="fs-1 mb-2">🌱</div>
        <h5 className="fw-bold" style={{ color: "#2D5016" }}>
          No Crop Plan Generated Yet
        </h5>
        <p className="text-muted mb-3">
          Select one of the recommended crops and enter your land area and
          budget to generate a personalized crop plan.
        </p>
        <div>
          <button
            type="button"
            className="btn btn-outline-success"
            onClick={onBack}
          >
            ← Back to Crop Recommendations
          </button>
        </div>
      </div>
    );
  }

  const {
    selectedCrop,
    overallSuitability,
    suitabilityExplanation,
    conditionAnalysis,
    cultivationPlan,
    growthTimeline,
    budgetBreakdown,
    riskManagement,
    recommendations,
    importantPrecautions,
  } = cropPlanner;

  const displayLandArea =
    cropPlanner.landArea ?? plannerInput?.landArea ?? null;
  const displayBudget = cropPlanner.budget ?? plannerInput?.budget ?? null;

  const budgetItems = Array.isArray(budgetBreakdown)
    ? budgetBreakdown
    : budgetBreakdown?.items ||
      budgetBreakdown?.breakdown ||
      budgetBreakdown?.categories ||
      [];

  const numericEstimatedTotal =
    typeof cropPlanner.totalEstimatedCost === "number"
      ? cropPlanner.totalEstimatedCost
      : typeof budgetBreakdown?.totalEstimatedCost === "number"
        ? budgetBreakdown.totalEstimatedCost
        : typeof budgetBreakdown?.estimatedTotalCost === "number"
          ? budgetBreakdown.estimatedTotalCost
          : null;

  const numericAvailableBudget =
    typeof displayBudget === "number" && Number.isFinite(displayBudget)
      ? displayBudget
      : null;

  const extraCultivationKeys = cultivationPlan
    ? Object.keys(cultivationPlan).filter(
        (key) => !CULTIVATION_SECTIONS.some((sec) => sec.key === key),
      )
    : [];

  return (
    <div className="planner-dashboard my-4">
      {/* ================= TOP ACTION BAR ================= */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <button
          type="button"
          className="btn btn-outline-success fw-semibold"
          onClick={onBack}
        >
          ← Back to Crop Recommendations
        </button>

        <button
          type="button"
          className="btn btn-danger fw-semibold shadow-sm"
          onClick={onDownload}
          disabled={pdfLoading}
        >
          {pdfLoading ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              />
              Downloading PDF...
            </>
          ) : (
            "📄 Download PDF Report"
          )}
        </button>
      </div>

      {/* ================= A. CROP OVERVIEW ================= */}
      <div className="card border-0 shadow-sm rounded-4 mb-4 overflow-hidden">
        <div
          className="card-header text-white py-3 px-4 d-flex flex-wrap justify-content-between align-items-center gap-2"
          style={{ backgroundColor: "#2D5016" }}
        >
          <h4 className="mb-0 fw-bold">
            🌾 Crop Overview — {selectedCrop || "Selected Crop"}
          </h4>
          {overallSuitability && (
            <span
              className={`badge fs-6 px-3 py-2 ${getSuitabilityBadgeClass(
                overallSuitability,
              )}`}
            >
              {overallSuitability}
            </span>
          )}
        </div>

        <div className="card-body p-4">
          <div className="row g-3 mb-3">
            <div className="col-md-4">
              <div className="p-3 rounded-3 bg-light h-100">
                <small className="text-muted d-block">Selected Crop</small>
                <strong className="fs-5" style={{ color: "#2D5016" }}>
                  {selectedCrop || "N/A"}
                </strong>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 rounded-3 bg-light h-100">
                <small className="text-muted d-block">Land Area</small>
                <strong className="fs-5 text-dark">
                  {displayLandArea !== null ? `${displayLandArea} acres` : "N/A"}
                </strong>
              </div>
            </div>

            <div className="col-md-4">
              <div className="p-3 rounded-3 bg-light h-100">
                <small className="text-muted d-block">Available Budget</small>
                <strong className="fs-5 text-success">
                  {displayBudget !== null
                    ? formatCurrency(displayBudget)
                    : "N/A"}
                </strong>
              </div>
            </div>
          </div>

          {suitabilityExplanation && (
            <div
              className="p-3 rounded-3"
              style={{
                backgroundColor: "#eef8f1",
                borderLeft: "4px solid #2D5016",
              }}
            >
              <strong className="d-block mb-1" style={{ color: "#2D5016" }}>
                Suitability Explanation
              </strong>
              <p className="mb-0 text-secondary">{suitabilityExplanation}</p>
            </div>
          )}
        </div>
      </div>

      {/* ================= B. CONDITION ANALYSIS ================= */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-header bg-white border-bottom py-3 px-4">
          <h5 className="mb-0 fw-bold" style={{ color: "#2D5016" }}>
            🔍 Condition Analysis
          </h5>
        </div>

        <div className="card-body p-4">
          {conditionAnalysis ? (
            <div className="row g-3">
              <div className="col-md-4">
                <div className="p-3 rounded-3 border border-success-subtle bg-success-subtle bg-opacity-10 h-100">
                  <h6 className="fw-bold text-success mb-2">
                    ✅ Matching Conditions
                  </h6>
                  {renderFlexibleValue(conditionAnalysis.matchingConditions)}
                </div>
              </div>

              <div className="col-md-4">
                <div className="p-3 rounded-3 border border-warning-subtle bg-warning-subtle bg-opacity-10 h-100">
                  <h6 className="fw-bold text-warning-emphasis mb-2">
                    ⚠️ Mismatching Conditions
                  </h6>
                  {renderFlexibleValue(conditionAnalysis.mismatchingConditions)}
                </div>
              </div>

              <div className="col-md-4">
                <div className="p-3 rounded-3 border border-danger-subtle bg-danger-subtle bg-opacity-10 h-100">
                  <h6 className="fw-bold text-danger mb-2">
                    🚨 Potential Risks
                  </h6>
                  {renderFlexibleValue(conditionAnalysis.potentialRisks)}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-muted mb-0">
              No condition analysis data available.
            </p>
          )}
        </div>
      </div>

      {/* ================= C. CULTIVATION PLAN ================= */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-header bg-white border-bottom py-3 px-4">
          <h5 className="mb-0 fw-bold" style={{ color: "#2D5016" }}>
            🚜 Cultivation Plan
          </h5>
        </div>

        <div className="card-body p-4">
          {cultivationPlan ? (
            <div className="row g-3">
              {CULTIVATION_SECTIONS.map(({ key, label, icon }) => (
                <div className="col-md-6" key={key}>
                  <div className="card h-100 border bg-light bg-opacity-50 rounded-3">
                    <div className="card-body">
                      <h6 className="fw-bold mb-2" style={{ color: "#2D5016" }}>
                        {icon} {label}
                      </h6>
                      {renderFlexibleValue(cultivationPlan[key])}
                    </div>
                  </div>
                </div>
              ))}

              {extraCultivationKeys.map((key) => (
                <div className="col-md-6" key={key}>
                  <div className="card h-100 border bg-light bg-opacity-50 rounded-3">
                    <div className="card-body">
                      <h6 className="fw-bold mb-2" style={{ color: "#2D5016" }}>
                        📌 {formatLabel(key)}
                      </h6>
                      {renderFlexibleValue(cultivationPlan[key])}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted mb-0">
              No cultivation plan details available.
            </p>
          )}
        </div>
      </div>

      {/* ================= D. GROWTH TIMELINE ================= */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-header bg-white border-bottom py-3 px-4">
          <h5 className="mb-0 fw-bold" style={{ color: "#2D5016" }}>
            📅 Growth Timeline
          </h5>
        </div>

        <div className="card-body p-4">
          {Array.isArray(growthTimeline) && growthTimeline.length > 0 ? (
            <div className="d-flex flex-column gap-3">
              {growthTimeline.map((stage, index) => {
                const stageName =
                  stage.stageName ||
                  stage.stage ||
                  stage.name ||
                  `Stage ${index + 1}`;
                const timeframe =
                  stage.timeframe || stage.duration || stage.days || "";
                const activities = stage.activities || stage.tasks || stage.description;

                return (
                  <div
                    key={index}
                    className="d-flex align-items-start gap-3 p-3 rounded-3 border bg-light bg-opacity-50"
                  >
                    <div
                      className="rounded-circle text-white fw-bold d-flex align-items-center justify-content-center flex-shrink-0"
                      style={{
                        width: "36px",
                        height: "36px",
                        backgroundColor: "#2D5016",
                      }}
                    >
                      {index + 1}
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                        <h6 className="fw-bold mb-0" style={{ color: "#2D5016" }}>
                          {stageName}
                        </h6>
                        {timeframe && (
                          <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-1">
                            ⏱️ {timeframe}
                          </span>
                        )}
                      </div>
                      {renderFlexibleValue(activities)}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-muted mb-0">
              No growth timeline stages available.
            </p>
          )}
        </div>
      </div>

      {/* ================= E. BUDGET BREAKDOWN ================= */}
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-header bg-white border-bottom py-3 px-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <h5 className="mb-0 fw-bold" style={{ color: "#2D5016" }}>
            💰 Budget Breakdown
          </h5>
          {numericAvailableBudget !== null && (
            <span className="badge bg-success fs-6 px-3 py-2">
              Available Budget: {formatCurrency(numericAvailableBudget)}
            </span>
          )}
        </div>

        <div className="card-body p-4">
          {numericAvailableBudget !== null &&
            numericEstimatedTotal !== null && (
              <div
                className={`alert ${
                  numericAvailableBudget >= numericEstimatedTotal
                    ? "alert-success"
                    : "alert-warning"
                } mb-4`}
              >
                <strong>Budget Comparison:</strong> Available Budget is{" "}
                <strong>{formatCurrency(numericAvailableBudget)}</strong> vs
                Estimated Cultivation Expenses{" "}
                <strong>{formatCurrency(numericEstimatedTotal)}</strong> (
                {numericAvailableBudget >= numericEstimatedTotal
                  ? `Surplus of ${formatCurrency(
                      numericAvailableBudget - numericEstimatedTotal,
                    )}`
                  : `Shortfall of ${formatCurrency(
                      numericEstimatedTotal - numericAvailableBudget,
                    )}`}
                ).
              </div>
            )}

          {Array.isArray(budgetItems) && budgetItems.length > 0 ? (
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle mb-0">
                <thead className="table-success">
                  <tr>
                    <th>Category</th>
                    <th>Estimated Cost</th>
                    <th>Allocation Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {budgetItems.map((item, index) => (
                    <tr key={index}>
                      <td className="fw-semibold">
                        {item.category || item.name || `Item ${index + 1}`}
                      </td>
                      <td className="fw-bold text-success">
                        {item.estimatedCost !== null &&
                        item.estimatedCost !== undefined &&
                        item.estimatedCost !== ""
                          ? typeof item.estimatedCost === "number"
                            ? formatCurrency(item.estimatedCost)
                            : String(item.estimatedCost)
                          : "N/A"}
                      </td>
                      <td className="text-secondary">
                        {item.allocationNotes || item.notes || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-muted mb-0">
              No budget breakdown items available.
            </p>
          )}
        </div>
      </div>

      {/* ================= F. RISK MANAGEMENT & G. RECOMMENDATIONS ================= */}
      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-bottom py-3 px-4">
              <h5 className="mb-0 fw-bold" style={{ color: "#2D5016" }}>
                🛡️ Risk Management
              </h5>
            </div>
            <div className="card-body p-4">
              {renderFlexibleValue(riskManagement)}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-header bg-white border-bottom py-3 px-4">
              <h5 className="mb-0 fw-bold" style={{ color: "#2D5016" }}>
                💡 Personalized Recommendations
              </h5>
            </div>
            <div className="card-body p-4">
              {renderFlexibleValue(recommendations)}
            </div>
          </div>
        </div>
      </div>

      {/* ================= H. IMPORTANT PRECAUTIONS ================= */}
      <div
        className="card border-0 shadow-sm rounded-4 mb-4"
        style={{
          backgroundColor: "#fff8e6",
          borderLeft: "5px solid #d97706",
        }}
      >
        <div className="card-body p-4">
          <h5 className="fw-bold text-warning-emphasis mb-3">
            ⚠️ Important Precautions
          </h5>
          {renderFlexibleValue(importantPrecautions)}
        </div>
      </div>
    </div>
  );
};

export default CropPlannerResult;

