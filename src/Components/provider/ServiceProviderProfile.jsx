import React, { useEffect, useState } from "react";
import { useServiceProvider } from "../../Hooks/useServiceProvider";

const ServiceProviderProfile = () => {
  const { state, fetchProfile, saveProfile } = useServiceProvider();
  const { profile, loading, saving, error } = state;

  const [form, setForm] = useState({
    username: "",
    language: "en",
    businessName: "",
    phone: "",
    address: "",
    profileImageUrl: "",
  });

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    if (profile) {
      setForm({
        username: profile.username || "",
        language: profile.language || "en",
        businessName: profile.businessName || "",
        phone: profile.phone || "",
        address: profile.address || "",
        profileImageUrl: profile.profileImageUrl || "",
      });
    }
  }, [profile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveProfile(form);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-success" />
      </div>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
            <h5 className="fw-bold mb-0 text-success">Service Provider Profile</h5>
            <span
              className={`badge ${
                profile?.verified ? "bg-success" : "bg-warning text-dark"
              }`}
            >
              {profile?.verified ? "Verified" : "Pending Verification"}
            </span>
          </div>
          <div className="card-body p-4">
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control bg-light"
                  value={profile?.email || ""}
                  disabled
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Username</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.username}
                  onChange={(e) => setForm({ ...form, username: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Business Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.businessName}
                  onChange={(e) =>
                    setForm({ ...form, businessName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label fw-semibold">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-8">
                <label className="form-label fw-semibold">Business Address</label>
                <input
                  type="text"
                  className="form-control"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label fw-semibold">Language</label>
                <select
                  className="form-select"
                  value={form.language}
                  onChange={(e) =>
                    setForm({ ...form, language: e.target.value })
                  }
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="pa">Punjabi</option>
                </select>
              </div>

              <div className="col-12 text-end mt-3">
                <button
                  type="submit"
                  className="btn btn-success px-4"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceProviderProfile;
