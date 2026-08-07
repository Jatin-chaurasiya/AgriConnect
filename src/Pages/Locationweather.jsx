import React from "react";
import { useLocationWeather } from "../Hooks/useLocationWeather";
import { useTranslation } from "react-i18next";

const LocationWeather = () => {
  const { state, dispatch, handleStateChange, fetchWeather } =
    useLocationWeather();
  const { t } = useTranslation();
  const {
    statesData,
    selectedState,
    selectedCity,
    village,
    cities,
    loading,
    currentWeather,
    weatherData,
  } = state;

  const handleClear = () => dispatch({ type: "RESET" });

  return (
    <>
      <div className="container my-4">
        <div className="card shadow-sm border-0 rounded-3">
          <div className="card-header text-center fw-semibold">
            🌍 {t("weather.title")}
            <div className="card-body">
              {/* ================= Current Weather ================= */}
              {currentWeather && (
                <div
                  className="card border-0 shadow-sm mb-4"
                  style={{ background: "#F4FAF6" }}
                >
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center flex-wrap">
                      <div>
                        <small className="text-success fw-semibold">
                          📍 Current Location
                        </small>

                        <h4
                          className="fw-bold mt-2 mb-1"
                          style={{ color: "#2D5016" }}
                        >
                          {currentWeather.location}
                        </h4>

                        <div className="text-muted">
                          🌤 {currentWeather.description}
                        </div>
                      </div>

                      <div className="text-end">
                        <h2
                          className="fw-bold mb-0"
                          style={{ color: "#2D5016" }}
                        >
                          {currentWeather.temperature.toFixed(1)}°C
                        </h2>
                      </div>
                    </div>

                    <hr />

                    <div className="row text-center">
                      <div className="col-md-3">
                        <h6>🌬 Wind</h6>
                        <strong>{currentWeather.windSpeed} km/h</strong>
                      </div>

                      <div className="col-md-3">
                        <h6>💧 Humidity</h6>
                        <strong>{currentWeather.humidity}%</strong>
                      </div>

                      <div className="col-md-3">
                        <h6>⏱ Pressure</h6>
                        <strong>{currentWeather.pressure} hPa</strong>
                      </div>

                      <div className="col-md-3">
                        <h6>🌧 Rainfall</h6>
                        <strong>{currentWeather.rainfall ?? 0} mm</strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= Divider ================= */}

              <div className="text-center my-4">
                <h5 className="fw-bold text-secondary">
                  Search Another Location
                </h5>
                <small className="text-muted">
                  Select another farm location to view weather
                </small>
              </div>

              {/* ================= Manual Search ================= */}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  fetchWeather();
                }}
              >
                <div className="row g-2">
                  <div className="col-md-4">
                    <select
                      className="form-select"
                      value={selectedState}
                      onChange={(e) => handleStateChange(e.target.value)}
                      required
                    >
                      <option value="">{t("weather.selectState")}</option>

                      {statesData.map((s) => (
                        <option key={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <select
                      className="form-select"
                      value={selectedCity}
                      onChange={(e) =>
                        dispatch({
                          type: "SET_CITY",
                          payload: e.target.value,
                        })
                      }
                      disabled={!selectedState}
                      required
                    >
                      <option value="">{t("weather.selectCity")}</option>

                      {cities.map((city) => (
                        <option key={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-4">
                    <input
                      className="form-control"
                      placeholder={t("weather.village")}
                      value={village}
                      onChange={(e) =>
                        dispatch({
                          type: "SET_VILLAGE",
                          payload: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="text-center mt-3">
                  <button
                    className="btn text-white px-4"
                    style={{ backgroundColor: "#2D5016" }}
                  >
                    ☁️ {t("weather.getWeather")}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-danger ms-2"
                    onClick={handleClear}
                  >
                    ✏️ {t("weather.clear")}
                  </button>
                </div>
              </form>

              {/* ================= Loader ================= */}

              {loading && (
                <div className="text-center mt-4">
                  <div className="spinner-border text-success"></div>
                </div>
              )}

              {weatherData && !loading && (
                <div className="mt-4">
                  <h4
                    className="text-center fw-bold"
                    style={{ color: "#2D5016" }}
                  >
                    {t("weather.weatherFor")} {weatherData.location}
                  </h4>

                  <p className="text-center text-muted">
                    🌤 {weatherData.temperature.toFixed(1)}°C &nbsp;
                    {weatherData.description}
                  </p>

                  <div className="card border-0 shadow-sm rounded-3 mb-3">
                    <div className="card-body p-0">
                      <div className="d-flex justify-content-between align-items-center px-4 py-2 border-bottom">
                        <span>🌬 Wind</span>
                        <span className="fw-semibold">
                          {weatherData.windSpeed} km/h
                        </span>
                      </div>

                      <div className="d-flex justify-content-between align-items-center px-4 py-2 border-bottom">
                        <span>💧 Humidity</span>
                        <span className="fw-semibold">
                          {weatherData.humidity}%
                        </span>
                      </div>

                      <div className="d-flex justify-content-between align-items-center px-4 py-2 border-bottom">
                        <span>⏱ Pressure</span>
                        <span className="fw-semibold">
                          {weatherData.pressure} hPa
                        </span>
                      </div>

                      <div className="d-flex justify-content-between align-items-center px-4 py-2">
                        <span>🌧 Rainfall</span>
                        <span className="fw-semibold">
                          {weatherData.rainfall ?? 0} mm
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= Hourly Forecast ================= */}

              {weatherData?.hourlyForecast?.length > 0 && !loading && (
                <div className="mt-5">
                  <h5
                    className="text-center fw-bold mb-3"
                    style={{ color: "#1565C0" }}
                  >
                    {t("weather.hourlyForecast")}
                  </h5>

                  <div className="d-flex overflow-auto gap-2 pb-2">
                    {weatherData.hourlyForecast.map((h, i) => (
                      <div
                        key={i}
                        className="forecast-card text-center flex-shrink-0"
                        style={{ minWidth: "100px" }}
                      >
                        <div className="fw-bold">{h.time}</div>
                        <div>🌡 {h.temperature.toFixed(1)}°C</div>
                        <small>{h.description}</small>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ================= 5 Day Forecast ================= */}

              {weatherData?.fiveDayForecast?.length > 0 && !loading && (
                <div className="mt-4">
                  <h5
                    className="text-center fw-bold mb-3"
                    style={{ color: "#1565C0" }}
                  >
                    {t("weather.fiveDayForecast")}
                  </h5>

                  <div className="d-flex overflow-auto gap-2 pb-2">
                    {weatherData.fiveDayForecast.map((d, i) => (
                      <div
                        key={i}
                        className="forecast-card text-center flex-shrink-0"
                        style={{ minWidth: "130px" }}
                      >
                        <div className="fw-bold">{d.date}</div>

                        <div>
                          🌡 {d.minTemp.toFixed(1)}°C - {d.maxTemp.toFixed(1)}°C
                        </div>

                        <small>{d.description}</small>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .forecast-card {
          border-radius: 10px;
          padding: 10px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          background: #fff;
        }
      `}</style>
    </>
  );
};

export default LocationWeather;
