import axiosInstance from "../Util/axiosConfig";
import { API_ENDPOINTS } from "../Util/apiEndPoints";

let cachedStates = null;

export const extractLocationErrorMessage = (error, fallbackMessage) => {
  if (error?.name === "CanceledError" || error?.code === "ERR_CANCELED") {
    return null;
  }
  if (error?.code === "ECONNABORTED") {
    return "Location request timed out. Please try again.";
  }
  if (error?.message === "Network Error") {
    return "Network unavailable. Please check your connection.";
  }
  const status = error?.response?.status;
  const serverMessage =
    error?.response?.data?.message || error?.response?.data?.error;

  if (serverMessage) return serverMessage;
  if (status === 400) return "Invalid location request parameters.";
  if (status === 401) return "Authentication required to load location data.";
  if (status === 403) return "Access denied for location data.";
  if (status === 404) return "No matching location records found.";
  if (status >= 500) return "Location service is temporarily unavailable.";
  return fallbackMessage;
};

export const getStates = async ({ forceRefresh = false, signal } = {}) => {
  if (!forceRefresh && Array.isArray(cachedStates) && cachedStates.length > 0) {
    return cachedStates;
  }
  const response = await axiosInstance.get(API_ENDPOINTS.LOCATION_STATES, {
    signal,
  });
  const data = Array.isArray(response.data) ? response.data : [];
  cachedStates = data;
  return data;
};

export const getDistricts = async (stateCode, signal) => {
  if (!stateCode) return [];
  const response = await axiosInstance.get(
    `${API_ENDPOINTS.LOCATION_DISTRICTS}/${stateCode}`,
    { signal }
  );
  return Array.isArray(response.data) ? response.data : [];
};

export const getSubdistricts = async (districtCode, signal) => {
  if (!districtCode) return [];
  const response = await axiosInstance.get(
    `${API_ENDPOINTS.LOCATION_SUBDISTRICTS}/${districtCode}`,
    { signal }
  );
  return Array.isArray(response.data) ? response.data : [];
};

export const getSubdistrictsByState = async (stateCode, signal) => {
  if (!stateCode) return [];
  const response = await axiosInstance.get(
    `${API_ENDPOINTS.LOCATION_SUBDISTRICTS_BY_STATE}/${stateCode}`,
    { signal }
  );
  return Array.isArray(response.data) ? response.data : [];
};

export const getVillages = async (
  stateCode,
  offset = 0,
  limit = 1000,
  signal
) => {
  if (!stateCode) {
    return {
      stateCode: null,
      stateNameEnglish: "",
      offset: 0,
      limit,
      total: 0,
      count: 0,
      villages: [],
    };
  }

  const response = await axiosInstance.get(API_ENDPOINTS.LOCATION_VILLAGES, {
    params: { stateCode, offset, limit },
    signal,
  });

  const payload = response.data || {};
  return {
    stateCode: payload.stateCode ?? stateCode,
    stateNameEnglish: payload.stateNameEnglish || "",
    offset: payload.offset ?? offset,
    limit: payload.limit ?? limit,
    total: payload.total ?? 0,
    count: payload.count ?? (Array.isArray(payload.villages) ? payload.villages.length : 0),
    villages: Array.isArray(payload.villages) ? payload.villages : [],
  };
};
