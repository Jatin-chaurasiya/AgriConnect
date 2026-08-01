import React from "react";
import { useTranslation } from "react-i18next";
import { useDiseasePrediction } from "../Hooks/useDiseasePrediction";

const DiseasePrediction = () => {
  const { t } = useTranslation();

  const { state, handleImageChange, handlePredict, handleReset } =
    useDiseasePrediction();

  const { selectedImage, previewImage, loading } = state;

  return (
    <>
      {/* ================= Hero Section ================= */}

      <section className="hero-section" style={{ backgroundColor: "#2D5016" }}>
        <div className="container text-center">
          <h1 className="display-4 fw-bold text-white mb-3">
            AI Disease Prediction System
          </h1>

          <p className="lead text-white">
            Detect crop diseases instantly using Artificial Intelligence.
          </p>
        </div>
      </section>

      {/* ================= Upload Section ================= */}

      <div className="container my-5">
        <div className="recommendation-form">
          <h2 className="text-center mb-4">Upload Crop Leaf Image</h2>

          <div className="row justify-content-center">
            <div className="col-lg-6">
              {/* Image Preview */}

              <div className="image-preview">
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt="Leaf Preview"
                    className="preview-img"
                  />
                ) : (
                  <div className="placeholder">
                    <i
                      className="bi bi-image"
                      style={{
                        fontSize: "60px",
                        color: "#999",
                      }}
                    ></i>

                    <p className="mt-3">No Image Selected</p>
                  </div>
                )}
              </div>

              {/* Upload */}

              <div className="mt-4">
                <input
                  type="file"
                  accept="image/*"
                  className="form-control"
                  onChange={handleImageChange}
                />
              </div>

              {/* Buttons */}

              <div className="text-center mt-4">
                <button
                  className="btn btn-warning btn-lg me-3"
                  disabled={!selectedImage || loading}
                  onClick={handlePredict}
                >
                  {loading ? "Predicting..." : "🔍 Predict Disease"}
                </button>

                <button
                  className="btn btn-success btn-lg"
                  onClick={handleReset}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= Prediction Result ================= */}

      {state.predictionResult && (
        <div className="result-section mt-5">
          <h2 className="text-center mb-4">Disease Prediction Result</h2>

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="result-card">
                {/* Disease Name */}

                <div className="text-center mb-4">
                  <h3 className="fw-bold text-danger">
                    🦠 {state.predictionResult.diseaseName}
                  </h3>

                  <span className="badge bg-success fs-6 mt-2">
                    Disease Detected
                  </span>
                </div>

                {/* Confidence */}

                <div className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <strong>Confidence Score</strong>

                    <strong>{state.predictionResult.confidence}%</strong>
                  </div>

                  <div className="progress" style={{ height: "25px" }}>
                    <div
                      className="progress-bar bg-success progress-bar-striped progress-bar-animated"
                      style={{
                        width: `${state.predictionResult.confidence}%`,
                      }}
                    >
                      {state.predictionResult.confidence}%
                    </div>
                  </div>
                </div>

                {/* Disease Details */}

                <div className="row">
                  {/* Symptoms */}

                  <div className="col-md-6 mb-4">
                    <div className="info-card h-100">
                      <h5 className="text-danger mb-3">🤒 Symptoms</h5>

                      <ul>
                        {state.predictionResult.symptoms.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Causes */}

                  <div className="col-md-6 mb-4">
                    <div className="info-card h-100">
                      <h5 className="text-warning mb-3">🌱 Causes</h5>

                      <ul>
                        {state.predictionResult.causes.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Treatment */}

                  <div className="col-md-6 mb-4">
                    <div className="info-card h-100">
                      <h5 className="text-primary mb-3">💊 Treatment</h5>

                      <ul>
                        {state.predictionResult.treatment.map((item, index) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Prevention */}

                  <div className="col-md-6 mb-4">
                    <div className="info-card h-100">
                      <h5 className="text-success mb-3">🛡 Prevention</h5>

                      <ul>
                        {state.predictionResult.prevention.map(
                          (item, index) => (
                            <li key={index}>{item}</li>
                          ),
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-4">
                  <button
                    className="btn btn-success btn-lg"
                    onClick={handleReset}
                  >
                    Predict Another Image
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= CSS ================= */}

      <style>
        {`

        .hero-section{
          padding:60px 0;
          margin-bottom:40px;
        }

        .recommendation-form{
          background:#fff;
          padding:30px;
          border-radius:12px;
          box-shadow:0 2px 10px rgba(0,0,0,.1);
        }

        .image-preview{

          width:100%;
          height:350px;

          border:2px dashed #cfcfcf;
          border-radius:12px;

          display:flex;
          align-items:center;
          justify-content:center;

          overflow:hidden;
          background:#fafafa;
        }

        .preview-img{

          width:100%;
          height:100%;
          object-fit:contain;
        }

        .placeholder{

          text-align:center;
          color:#666;
        }
          .result-section{
  background:#f8f9fa;
  padding:40px 20px;
  border-radius:12px;
}

.result-card{
  background:#fff;
  padding:35px;
  border-radius:12px;
  box-shadow:0 4px 15px rgba(0,0,0,.1);
}

.info-card{
  background:#f8f9fa;
  border-radius:10px;
  padding:20px;
  border-left:5px solid #2D5016;
}

.info-card ul{
  margin:0;
  padding-left:18px;
}

.info-card li{
  margin-bottom:8px;
}

      `}
      </style>
    </>
  );
};

export default DiseasePrediction;
