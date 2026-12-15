import axiosInstance from "../Util/axiosConfig";
import { API_ENDPOINTS } from "../Util/apiEndPoints";

const LOGIN_ENDPOINT_MAP = {
  FARMER: API_ENDPOINTS.FARMER_LOGIN,
  PROVIDER: API_ENDPOINTS.PROVIDER_LOGIN,
  ADMIN: API_ENDPOINTS.ADMIN_LOGIN,
};

const REGISTER_ENDPOINT_MAP = {
  FARMER: API_ENDPOINTS.FARMER_REGISTER,
  PROVIDER: API_ENDPOINTS.PROVIDER_REGISTER,
};

export const loginByRole = async (role, credentials) => {
  const endpoint = LOGIN_ENDPOINT_MAP[role] || API_ENDPOINTS.FARMER_LOGIN;
  const response = await axiosInstance.post(endpoint, {
    email: credentials.email,
    password: credentials.password,
  });
  return response.data;
};

export const registerByRole = async (role, payload) => {
  const endpoint = REGISTER_ENDPOINT_MAP[role];
  if (!endpoint) {
    throw new Error("Registration is not supported for this role.");
  }
  const response = await axiosInstance.post(endpoint, payload);
  return response.data;
};
