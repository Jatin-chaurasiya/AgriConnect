import axiosInstance from "../Util/axiosConfig";
import { API_ENDPOINTS } from "../Util/apiEndPoints";

export const getAdminDashboardApi = async () => {
  const response = await axiosInstance.get(API_ENDPOINTS.ADMIN_DASHBOARD);
  return response.data;
};

// ================= Farmer Management =================

export const getAdminFarmersApi = async (
  keyword = "",
  active = null,
  page = 0,
  size = 10
) => {
  const params = { keyword, page, size };
  if (active !== null && active !== "") params.active = active;
  const response = await axiosInstance.get(API_ENDPOINTS.ADMIN_FARMERS, { params });
  return response.data;
};

export const updateAdminFarmerStatusApi = async (farmerId, active, reason = "") => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_FARMERS}/${farmerId}/status`,
    reason ? { reason } : null,
    { params: { active } }
  );
  return response.data;
};

export const getAdminFarmerBookingsApi = async (farmerId, page = 0, size = 10) => {
  const response = await axiosInstance.get(
    `${API_ENDPOINTS.ADMIN_FARMERS}/${farmerId}/bookings`,
    { params: { page, size } }
  );
  return response.data;
};

// ================= Service Provider Management =================

export const getAdminProvidersApi = async (
  keyword = "",
  verificationStatus = null,
  active = null,
  page = 0,
  size = 10
) => {
  const params = { keyword, page, size };
  if (verificationStatus) params.verificationStatus = verificationStatus;
  if (active !== null && active !== "") params.active = active;
  const response = await axiosInstance.get(API_ENDPOINTS.ADMIN_PROVIDERS, { params });
  return response.data;
};

export const verifyAdminProviderApi = async (providerId) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_PROVIDERS}/${providerId}/verify`
  );
  return response.data;
};

export const rejectAdminProviderApi = async (providerId, reason) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_PROVIDERS}/${providerId}/reject`,
    { reason }
  );
  return response.data;
};

export const activateAdminProviderApi = async (providerId) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_PROVIDERS}/${providerId}/activate`
  );
  return response.data;
};

export const deactivateAdminProviderApi = async (providerId, reason) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_PROVIDERS}/${providerId}/deactivate`,
    { reason }
  );
  return response.data;
};

export const getAdminProviderServicesApi = async (providerId, page = 0, size = 10) => {
  const response = await axiosInstance.get(
    `${API_ENDPOINTS.ADMIN_PROVIDERS}/${providerId}/services`,
    { params: { page, size } }
  );
  return response.data;
};

export const getAdminProviderActivityApi = async (providerId) => {
  const response = await axiosInstance.get(
    `${API_ENDPOINTS.ADMIN_PROVIDERS}/${providerId}/activity`
  );
  return response.data;
};

// ================= Service Management =================

export const getAdminServicesApi = async (
  keyword = "",
  status = null,
  availability = null,
  includeDeleted = false,
  page = 0,
  size = 10
) => {
  const params = { keyword, includeDeleted, page, size };
  if (status !== null && status !== "") params.status = status;
  if (availability !== null && availability !== "") params.availability = availability;
  const response = await axiosInstance.get(API_ENDPOINTS.ADMIN_SERVICES, { params });
  return response.data;
};

export const disableAdminServiceApi = async (serviceId, reason) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_SERVICES}/${serviceId}/disable`,
    { reason }
  );
  return response.data;
};

export const enableAdminServiceApi = async (serviceId) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_SERVICES}/${serviceId}/enable`
  );
  return response.data;
};

export const deleteAdminServiceApi = async (serviceId, reason) => {
  const response = await axiosInstance.delete(
    `${API_ENDPOINTS.ADMIN_SERVICES}/${serviceId}`,
    { params: { reason }, data: { reason } }
  );
  return response.data;
};

// ================= Booking Management =================

export const getAdminBookingsApi = async (status = null, page = 0, size = 10) => {
  const params = { page, size };
  if (status) params.status = status;
  const response = await axiosInstance.get(API_ENDPOINTS.ADMIN_BOOKINGS, { params });
  return response.data;
};

export const cancelAdminBookingApi = async (bookingId, reason) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.ADMIN_BOOKINGS}/${bookingId}/cancel`,
    { reason }
  );
  return response.data;
};
