import axiosInstance from "../Util/axiosConfig";
import { API_ENDPOINTS } from "../Util/apiEndPoints";

export const getProviderDashboard = async () => {
  const response = await axiosInstance.get(API_ENDPOINTS.PROVIDER_DASHBOARD);
  return response.data;
};

export const getProviderProfile = async () => {
  const response = await axiosInstance.get(API_ENDPOINTS.PROVIDER_PROFILE);
  return response.data;
};

export const updateProviderProfile = async (payload) => {
  const response = await axiosInstance.put(API_ENDPOINTS.PROVIDER_PROFILE, payload);
  return response.data;
};

export const toggleProviderServiceStatus = async (serviceId, { status, availability }) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.MY_SERVICE_DETAIL}/${serviceId}/status`,
    null,
    { params: { status, availability } }
  );
  return response.data;
};

export const getProviderServiceDetail = async (serviceId) => {
  const response = await axiosInstance.get(
    `${API_ENDPOINTS.MY_SERVICE_DETAIL}/${serviceId}`
  );
  return response.data;
};

export const getAllProviderBookingsApi = async (status = null, page = 0, size = 10) => {
  const params = { page, size };
  if (status) params.status = status;
  const response = await axiosInstance.get(API_ENDPOINTS.PROVIDER_ALL_BOOKINGS, { params });
  return response.data;
};
