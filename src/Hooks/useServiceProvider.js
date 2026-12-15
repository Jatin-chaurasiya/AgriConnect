import { useReducer, useCallback } from "react";
import { toast } from "react-toastify";
import {
  initialState,
  serviceProviderReducer,
} from "../reducers/serviceProviderReducer";
import {
  getProviderDashboard,
  getProviderProfile,
  updateProviderProfile,
  toggleProviderServiceStatus,
} from "../api/serviceProviderApi";

export const useServiceProvider = () => {
  const [state, dispatch] = useReducer(serviceProviderReducer, initialState);

  const fetchDashboard = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const data = await getProviderDashboard();
      dispatch({ type: "SET_DASHBOARD", payload: data });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load dashboard";
      dispatch({ type: "SET_ERROR", payload: msg });
    }
  }, []);

  const fetchProfile = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const data = await getProviderProfile();
      dispatch({ type: "SET_PROFILE", payload: data });
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to load profile";
      dispatch({ type: "SET_ERROR", payload: msg });
    }
  }, []);

  const saveProfile = useCallback(async (payload) => {
    dispatch({ type: "SET_SAVING", payload: true });
    try {
      const data = await updateProviderProfile(payload);
      dispatch({ type: "SET_PROFILE", payload: data });
      toast.success("Profile updated successfully");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update profile";
      dispatch({ type: "SET_ERROR", payload: msg });
      toast.error(msg);
      return false;
    }
  }, []);

  const toggleService = useCallback(async (serviceId, params) => {
    try {
      await toggleProviderServiceStatus(serviceId, params);
      toast.success("Service status updated");
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update service status");
      return false;
    }
  }, []);

  return {
    state,
    fetchDashboard,
    fetchProfile,
    saveProfile,
    toggleService,
  };
};
