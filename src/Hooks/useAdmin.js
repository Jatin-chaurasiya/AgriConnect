import { useReducer, useCallback } from "react";
import { toast } from "react-toastify";
import { initialState, adminReducer } from "../reducers/adminReducer";
import {
  getAdminDashboardApi,
  getAdminFarmersApi,
  updateAdminFarmerStatusApi,
  getAdminFarmerBookingsApi,
  getAdminProvidersApi,
  verifyAdminProviderApi,
  rejectAdminProviderApi,
  activateAdminProviderApi,
  deactivateAdminProviderApi,
  getAdminProviderServicesApi,
  getAdminProviderActivityApi,
  getAdminServicesApi,
  disableAdminServiceApi,
  enableAdminServiceApi,
  deleteAdminServiceApi,
  getAdminBookingsApi,
  cancelAdminBookingApi,
} from "../api/adminApi";

export const useAdmin = () => {
  const [state, dispatch] = useReducer(adminReducer, initialState);

  const fetchDashboard = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const data = await getAdminDashboardApi();
      dispatch({ type: "SET_DASHBOARD", payload: data });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err.response?.data?.message || "Failed to load admin dashboard",
      });
    }
  }, []);

  // ================= Farmers =================

  const fetchFarmers = useCallback(
    async (keyword = "", active = null, page = 0, size = 10) => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const data = await getAdminFarmersApi(keyword, active, page, size);
        dispatch({ type: "SET_FARMERS", payload: data });
      } catch (err) {
        dispatch({
          type: "SET_ERROR",
          payload: err.response?.data?.message || "Failed to load farmers",
        });
      }
    },
    []
  );

  const toggleFarmerStatus = useCallback(async (farmerId, active, reason = "") => {
    try {
      await updateAdminFarmerStatusApi(farmerId, active, reason);
      toast.success(
        active
          ? "Farmer activated successfully. Notification processed."
          : "Farmer deactivated successfully. Notification processed."
      );
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update farmer status";
      toast.error(msg);
      throw new Error(msg);
    }
  }, []);

  const fetchFarmerBookings = useCallback(async (farmerId, page = 0, size = 10) => {
    return await getAdminFarmerBookingsApi(farmerId, page, size);
  }, []);

  // ================= Service Providers =================

  const fetchProviders = useCallback(
    async (
      keyword = "",
      verificationStatus = null,
      active = null,
      page = 0,
      size = 10
    ) => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const data = await getAdminProvidersApi(
          keyword,
          verificationStatus,
          active,
          page,
          size
        );
        dispatch({ type: "SET_PROVIDERS", payload: data });
      } catch (err) {
        dispatch({
          type: "SET_ERROR",
          payload: err.response?.data?.message || "Failed to load providers",
        });
      }
    },
    []
  );

  const verifyProvider = useCallback(async (providerId) => {
    try {
      await verifyAdminProviderApi(providerId);
      toast.success("Service Provider verified successfully.");
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to verify provider");
      return false;
    }
  }, []);

  const rejectProvider = useCallback(async (providerId, reason) => {
    try {
      await rejectAdminProviderApi(providerId, reason);
      toast.success("Service Provider rejected. Notification processed.");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to reject provider";
      toast.error(msg);
      throw new Error(msg);
    }
  }, []);

  const activateProvider = useCallback(async (providerId) => {
    try {
      await activateAdminProviderApi(providerId);
      toast.success("Service Provider activated successfully.");
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to activate provider");
      return false;
    }
  }, []);

  const deactivateProvider = useCallback(async (providerId, reason) => {
    try {
      await deactivateAdminProviderApi(providerId, reason);
      toast.success("Service Provider deactivated. Notification processed.");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to deactivate provider";
      toast.error(msg);
      throw new Error(msg);
    }
  }, []);

  const fetchProviderServices = useCallback(async (providerId, page = 0, size = 10) => {
    return await getAdminProviderServicesApi(providerId, page, size);
  }, []);

  const fetchProviderActivity = useCallback(async (providerId) => {
    return await getAdminProviderActivityApi(providerId);
  }, []);

  // ================= Services =================

  const fetchServices = useCallback(
    async (
      keyword = "",
      status = null,
      availability = null,
      includeDeleted = false,
      page = 0,
      size = 10
    ) => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const data = await getAdminServicesApi(
          keyword,
          status,
          availability,
          includeDeleted,
          page,
          size
        );
        dispatch({ type: "SET_SERVICES", payload: data });
      } catch (err) {
        dispatch({
          type: "SET_ERROR",
          payload: err.response?.data?.message || "Failed to load services",
        });
      }
    },
    []
  );

  const disableService = useCallback(async (serviceId, reason) => {
    try {
      await disableAdminServiceApi(serviceId, reason);
      toast.success("Service disabled successfully. Provider has been notified.");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to disable service";
      toast.error(msg);
      throw new Error(msg);
    }
  }, []);

  const enableService = useCallback(async (serviceId) => {
    try {
      await enableAdminServiceApi(serviceId);
      toast.success("Service enabled successfully.");
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to enable service");
      return false;
    }
  }, []);

  const deleteServiceByAdmin = useCallback(async (serviceId, reason) => {
    try {
      await deleteAdminServiceApi(serviceId, reason);
      toast.success("Service deleted successfully. Provider has been notified.");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete service";
      toast.error(msg);
      throw new Error(msg);
    }
  }, []);

  // ================= Bookings =================

  const fetchBookings = useCallback(async (status = null, page = 0, size = 10) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const data = await getAdminBookingsApi(status, page, size);
      dispatch({ type: "SET_BOOKINGS", payload: data });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err.response?.data?.message || "Failed to load bookings",
      });
    }
  }, []);

  const cancelBooking = useCallback(async (bookingId, reason) => {
    try {
      await cancelAdminBookingApi(bookingId, reason);
      toast.success("Booking cancelled successfully. Both parties have been notified.");
      return true;
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to cancel booking";
      toast.error(msg);
      throw new Error(msg);
    }
  }, []);

  return {
    state,
    fetchDashboard,
    fetchFarmers,
    toggleFarmerStatus,
    fetchFarmerBookings,
    fetchProviders,
    verifyProvider,
    rejectProvider,
    activateProvider,
    deactivateProvider,
    fetchProviderServices,
    fetchProviderActivity,
    fetchServices,
    disableService,
    enableService,
    deleteServiceByAdmin,
    fetchBookings,
    cancelBooking,
  };
};
