import React from "react";
import { useLogin } from "../Hooks/useLogin";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const ROLE_OPTIONS = [
  {
    key: "FARMER",
    label: "Farmer",
    title: "Farmer Login",
    subtitle: "Access crop planner, weather, schemes & service bookings",
    icon: "bi-flower1",
  },
  {
    key: "PROVIDER",
    label: "Provider",
    title: "Service Provider Login",
    subtitle: "Manage your agricultural services & farmer bookings",
    icon: "bi-tools",
  },
  {
    key: "ADMIN",
    label: "Admin",
    title: "Admin Login",
    subtitle: "Platform-wide monitoring, verification & management",
    icon: "bi-shield-lock-fill",
  },
];

const LoginPage = () => {
  const { state, selectedRole, handleRoleSelect, handleChange, handleSubmit } =
    useLogin();
  const { email, password, loading, error } = state;
  const navigate = useNavigate();
  const { t } = useTranslation();

  const activeRole =
    ROLE_OPTIONS.find((r) => r.key === selectedRole) || ROLE_OPTIONS[0];

  return (
    <>
      <div className="login-container">
        <div className="card login-card p-4">
          <div className="text-center mb-3">
            <i className={`bi ${activeRole.icon} fs-1 text-success`}></i>
            <h3 className="fw-bold mt-2 text-agri">{activeRole.title}</h3>
            <p className="text-muted small mb-0">{activeRole.subtitle}</p>
          </div>

          {/* Role Selector */}
          <div className="role-selector d-flex gap-2 mb-4" role="tablist">
            {ROLE_OPTIONS.map((roleOpt) => (
              <button
                key={roleOpt.key}
                type="button"
                className={`btn flex-fill role-tab ${
                  selectedRole === roleOpt.key ? "active" : ""
                }`}
                onClick={() => handleRoleSelect(roleOpt.key)}
              >
                {roleOpt.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">
                <i className="bi bi-envelope-fill me-2 text-success"></i>
                {t("login.email")}
              </label>
              <input
                type="email"
                name="email"
                value={email ?? ""}
                onChange={handleChange}
                className="form-control shadow-sm"
                placeholder={t("login.emailPlaceholder")}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">
                <i className="bi bi-lock-fill me-2 text-success"></i>
                {t("login.password")}
              </label>
              <input
                type="password"
                name="password"
                value={password ?? ""}
                onChange={handleChange}
                className="form-control shadow-sm"
                placeholder={t("login.passwordPlaceholder")}
                required
              />
            </div>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-agri w-100 shadow-sm"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    {t("login.loggingIn")}
                  </>
                ) : (
                  <>
                    <i className="bi bi-person-check-fill me-2"></i>
                    {t("login.loginButton")}
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn-back w-100 shadow-sm"
                onClick={() => navigate("/")}
              >
                <i className="bi bi-arrow-left-circle me-2"></i>
                {t("login.backButton")}
              </button>
            </div>

            {selectedRole !== "ADMIN" && (
              <p className="mt-3 text-center mb-0">
                {t("login.noAccount")}
                <span
                  className="register-link ms-1"
                  onClick={() =>
                    navigate(
                      selectedRole === "PROVIDER"
                        ? "/register/provider"
                        : "/register/farmer"
                    )
                  }
                >
                  {t("login.registerHere")}
                </span>
              </p>
            )}
          </form>
        </div>
      </div>

      <style>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #2D5016;
          padding: 20px;
          font-family: 'Segoe UI', sans-serif;
        }

        .login-card {
          max-width: 440px;
          width: 100%;
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          animation: floatIn 0.5s ease-in-out;
        }

        @keyframes floatIn {
          from {
            transform: translateY(-20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        .role-tab {
          border: 1px solid #d0e2cc;
          background: #f4f8f3;
          color: #2d5016;
          font-weight: 600;
          border-radius: 10px;
          padding: 8px 10px;
          transition: all 0.2s ease;
        }

        .role-tab.active {
          background: #2e7d32;
          color: #ffffff;
          border-color: #2e7d32;
        }

        .text-agri {
          color: #2e7d32;
        }

        .btn-agri {
          background-color: #2e7d32;
          color: #fff;
          font-weight: bold;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .btn-agri:hover {
          background-color: #256427;
          color: #fff;
        }

        .btn-back {
          background-color: #f57c00;
          color: #fff;
          font-weight: bold;
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .btn-back:hover {
          background-color: #d96800;
          color: #fff;
        }

        .register-link {
          color: #f57c00;
          font-weight: 600;
          cursor: pointer;
        }

        .register-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </>
  );
};

export default LoginPage;
