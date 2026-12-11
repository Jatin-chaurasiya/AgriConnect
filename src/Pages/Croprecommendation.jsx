import React, { useState } from "react";
import { useCropRecommendation } from "../Hooks/useCropRecommendation";
import { useTranslation } from "react-i18next";
import CropPlannerModal from "../Components/CropPlannerModal";
import CropPlannerResult from "../Components/CropPlannerResult";

const CropRecommendation = () => {
  const { t } = useTranslation();

  const {
    state,
    dispatch,
    handleSubmit,
    handleGenerateCropPlanner,
    handleRetryCropPlanner,
    handleClearPlanner,
    handleDownloadPlanner,
    handleReset,
  } = useCropRecommendation();

  const {
    formData,
    loading,
    recommendedCrop,
    plannerLoading,
    cropPlanner,
    plannerError,
    plannerInput,
    pdfLoading,
  } = state;

  const [modalCrop, setModalCrop] = useState(null);

  const isPlannerViewActive = Boolean(
    plannerLoading || plannerError || cropPlanner,
  );

  const handleModalSubmit = async (selectedCrop, landArea, budget) => {
    setModalCrop(null);
    await handleGenerateCropPlanner(selectedCrop, landArea, budget);
  };

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  };

  return (
    <>
      {/* ================= HERO ================= */}

      <section className="hero-section" style={{ backgroundColor: "#2D5016" }}>
        <div className="container text-center">
          <h1 className="display-5 fw-bold text-white mb-3">
            🌱 AI Crop Recommendation
          </h1>

          <p className="lead text-white mb-0">
            Get the most suitable crop based on your farm location, soil and
            farming conditions.
          </p>
        </div>
      </section>

      <div className="container my-5">
        {/* ================= FARM DETAILS ================= */}

        <div className="recommendation-form">
          <div className="text-center mb-4">
            <h2 className="fw-bold" style={{ color: "#2D5016" }}>
              🌾 Tell Us About Your Farm
            </h2>

            <p className="text-muted mb-0">
              Provide your farm location and basic farming conditions.
            </p>
          </div>

          {/* ================= LOCATION ================= */}

          <div className="section-title">📍 Farm Location</div>

          <div className="row">
            {/* STATE */}

            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">State</label>

              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select State</option>

                {[
                  "Andhra Pradesh",
                  "Assam",
                  "Bihar",
                  "Gujarat",
                  "Haryana",
                  "Karnataka",
                  "Madhya Pradesh",
                  "Maharashtra",
                  "Odisha",
                  "Punjab",
                  "Rajasthan",
                  "Tamil Nadu",
                  "Telangana",
                  "Uttar Pradesh",
                  "West Bengal",
                ].map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* DISTRICT */}

            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">District</label>

              <input
                type="text"
                name="district"
                value={formData.district}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter district"
                required
              />

              <small className="text-muted">Example: Nagaon</small>
            </div>

            {/* VILLAGE */}

            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">Village</label>

              <input
                type="text"
                name="village"
                value={formData.village}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter village"
              />

              <small className="text-muted">
                Used for more location-specific weather data.
              </small>
            </div>
          </div>

          {/* ================= AUTOMATIC WEATHER ================= */}

          <div className="weather-info-box mt-2 mb-4">
            <div className="d-flex align-items-start">
              <div className="weather-icon">🌦️</div>

              <div>
                <h6 className="fw-bold mb-1">
                  Weather Data — Automatically Retrieved
                </h6>

                <p className="text-muted mb-1">
                  Temperature and humidity will be automatically fetched from
                  the Weather API using your selected location.
                </p>

                <small className="text-muted">
                  State, district and village help identify the location.
                  Village is used for weather lookup and does not directly act
                  as a crop-model feature.
                </small>
              </div>
            </div>
          </div>

          {/* ================= FARMING CONDITIONS ================= */}

          <div className="section-title">🌱 Farming Conditions</div>

          <div className="row">
            {/* SEASON */}

            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">Season</label>

              <select
                name="season"
                value={formData.season}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Season</option>
                <option value="Kharif">Kharif</option>
                <option value="Rabi">Rabi</option>
                <option value="Zaid">Zaid</option>
              </select>
            </div>

            {/* SOIL TYPE */}

            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">Soil Type</label>

              <select
                name="soilType"
                value={formData.soilType}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Soil Type</option>
                <option value="Clay">Clay</option>
                <option value="Loamy">Loamy</option>
                <option value="Sandy">Sandy</option>
                <option value="Sandy Loam">Sandy Loam</option>
                <option value="Clay Loam">Clay Loam</option>
                <option value="Black">Black</option>
                <option value="Red">Red</option>
                <option value="Alluvial">Alluvial</option>
                <option value="Laterite">Laterite</option>
              </select>
            </div>

            {/* IRRIGATION */}

            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">Irrigation</label>

              <select
                name="irrigation"
                value={formData.irrigation}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Irrigation</option>
                <option value="Low">Low</option>
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* PREVIOUS CROP */}

            <div className="col-md-4 mb-3">
              <label className="form-label fw-semibold">Previous Crop</label>

              <select
                name="previousCrop"
                value={formData.previousCrop}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Previous Crop</option>

                {[
                  "Rice",
                  "Wheat",
                  "Maize",
                  "Jute",
                  "Soybean",
                  "Groundnut",
                  "Mustard",
                  "Gram",
                  "Potato",
                  "Cotton",
                  "Sugarcane",
                  "Other",
                ].map((crop) => (
                  <option key={crop} value={crop}>
                    {crop}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* ================= AUTOMATIC DATA ================= */}

          <div className="auto-data-section mt-3">
            <h6 className="fw-bold mb-3">⚡ Automatically Retrieved Data</h6>

            <div className="row">
              <div className="col-md-4 mb-2">
                <div className="auto-data-card">
                  <span>🌡️ Temperature</span>
                  <strong>Auto</strong>
                </div>
              </div>

              <div className="col-md-4 mb-2">
                <div className="auto-data-card">
                  <span>💧 Humidity</span>
                  <strong>Auto</strong>
                </div>
              </div>

              <div className="col-md-4 mb-2">
                <div className="auto-data-card">
                  <span>🌧️ Rainfall</span>
                  <strong>Auto</strong>
                </div>
              </div>
            </div>

            <small className="text-muted d-block mt-2">
              Temperature & humidity are fetched from the Weather API. Rainfall
              is automatically retrieved from district-level rainfall data.
            </small>
          </div>

          {/* ================= SUBMIT ================= */}

          <div className="text-center mt-5">
            <button
              type="button"
              onClick={handleSubmit}
              className="btn recommendation-btn btn-lg px-5"
              disabled={loading}
            >
              {loading
                ? "Analyzing Farm Conditions..."
                : "🌱 Get Crop Recommendation"}
            </button>
          </div>
        </div>

        {/* ================= RECOMMENDATION RESULT ================= */}

        {!isPlannerViewActive && recommendedCrop?.recommendations?.length > 0 && (
          <div className="result-section mt-5">
            <div className="text-center mb-4">
              <div style={{ fontSize: "45px" }}>🌱</div>

              <h2 className="fw-bold mb-2">Recommended Crops</h2>

              <p className="text-muted">
                Based on your farm conditions, these crops are most suitable.
                Select one crop to generate a personalized crop plan.
              </p>
            </div>

            <div className="row justify-content-center g-4">
              {recommendedCrop.recommendations.map((item, index) => (
                <div className="col-md-4" key={item.crop}>
                  <div
                    className={`crop-recommendation-card ${index === 0 ? "best-crop" : ""
                      }`}
                  >
                    {/* Rank */}

                    <div className="crop-rank">#{index + 1}</div>

                    {/* Crop */}

                    <div className="text-center">
                      <div className="crop-icon">
                        {index === 0 ? "🌾" : "🌱"}
                      </div>

                      <h3 className="fw-bold mb-2" style={{ color: "#2D5016" }}>
                        {t(`crops.${item.crop.toLowerCase()}`, item.crop)}
                      </h3>

                      {/* Probability */}

                      <div className="probability">
                        {item.probability.toFixed(2)}%
                      </div>

                      <p className="text-muted mb-3">Suitability</p>

                      {/* Progress bar */}

                      <div className="progress" style={{ height: "10px" }}>
                        <div
                          className="progress-bar bg-success"
                          role="progressbar"
                          style={{
                            width: `${Math.min(item.probability, 100)}%`,
                          }}
                        />
                      </div>

                      {index === 0 && (
                        <span className="badge bg-success mt-3 px-3 py-2">
                          ⭐ Best Recommendation
                        </span>
                      )}

                      <button
                        type="button"
                        className="btn btn-success w-100 mt-3 fw-semibold"
                        style={{
                          backgroundColor: "#2D5016",
                          borderColor: "#2D5016",
                        }}
                        onClick={() => setModalCrop(item.crop)}
                        disabled={plannerLoading}
                      >
                        🌾 Generate Crop Plan
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* ================= New Recommendation CTA ================= */}

            <div className="text-center mt-5">
              <button
                onClick={handleReset}
                className="btn btn-success btn-lg px-4"
              >
                🔄 New Recommendation
              </button>
            </div>
          </div>
        )}

        {/* ================= PERSONALIZED CROP PLANNER ================= */}

        {isPlannerViewActive && (
          <CropPlannerResult
            cropPlanner={cropPlanner}
            plannerInput={plannerInput}
            loading={plannerLoading}
            error={plannerError}
            pdfLoading={pdfLoading}
            onRetry={handleRetryCropPlanner}
            onBack={handleClearPlanner}
            onDownload={handleDownloadPlanner}
          />
        )}

        {/* ================= PLANNER INPUT MODAL ================= */}

        <CropPlannerModal
          show={Boolean(modalCrop)}
          selectedCrop={modalCrop}
          loading={plannerLoading}
          onClose={() => setModalCrop(null)}
          onSubmit={handleModalSubmit}
        />
      </div>

      {/* ================= STYLES ================= */}

      <style>{`

        .hero-section {
          padding: 65px 0;
          margin-bottom: 45px;
        }

        .recommendation-form {
          background: #ffffff;
          padding: 40px;
          border-radius: 18px;
          box-shadow: 0 5px 25px rgba(0,0,0,0.08);
        }

        .section-title {
          font-size: 20px;
          font-weight: 700;
          color: #2D5016;
          border-bottom: 2px solid #e9f1e6;
          padding-bottom: 10px;
          margin-bottom: 20px;
        }

        .form-label {
          color: #333;
        }

        .form-control,
        .form-select {
          min-height: 48px;
          border-radius: 9px;
        }

        .weather-info-box {
          background: #eef8f1;
          border: 1px solid #c9e6d1;
          border-radius: 12px;
          padding: 18px;
        }

        .weather-icon {
          font-size: 30px;
          margin-right: 15px;
        }

        .auto-data-section {
          background: #f8faf8;
          border-radius: 12px;
          padding: 20px;
          border: 1px solid #e5ebe5;
        }

        .auto-data-card {
          background: white;
          border-radius: 10px;
          padding: 15px;
          display: flex;
          justify-content: space-between;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }

        .auto-data-card span {
          color: #555;
        }

        .auto-data-card strong {
          color: #2D5016;
        }

        .recommendation-btn {
          background: #2D5016;
          color: white;
          border: none;
          border-radius: 10px;
          transition: 0.2s;
        }

        .recommendation-btn:hover {
          background: #234010;
          color: white;
          transform: translateY(-1px);
        }

        .result-section {
          background: #f8faf8;
          padding: 45px 25px;
          border-radius: 18px;
        }

        .recommended-icon {
          font-size: 45px;
          margin-bottom: 5px;
        }

        .crop-card {
          background: white;
          max-width: 420px;
          padding: 30px;
          border-radius: 14px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.08);
          border-left: 5px solid #28a745;
        }

        @media (max-width: 768px) {

          .recommendation-form {
            padding: 20px;
          }

          .hero-section {
            padding: 45px 15px;
          }

          .auto-data-card {
            margin-bottom: 10px;
          }

        }

      `}</style>
    </>
  );
};

export default CropRecommendation;
