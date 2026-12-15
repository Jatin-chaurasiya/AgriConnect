import { useReducer, useCallback } from "react";
import {
  initialState,
  notificationReducer,
} from "../reducers/notificationReducer";
import {
  getMyNotificationsApi,
  getUnreadNotificationCountApi,
  markNotificationReadApi,
  markAllNotificationsReadApi,
} from "../api/notificationApi";

export const useNotifications = () => {
  const [state, dispatch] = useReducer(notificationReducer, initialState);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const data = await getUnreadNotificationCountApi();
      dispatch({ type: "SET_UNREAD_COUNT", payload: data?.unreadCount ?? 0 });
    } catch {
      // Silently ignore background count poll errors
    }
  }, []);

  const fetchNotifications = useCallback(async (page = 0, size = 15) => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const data = await getMyNotificationsApi(page, size);
      dispatch({ type: "SET_NOTIFICATIONS", payload: data });
      await fetchUnreadCount();
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: err.response?.data?.message || "Failed to load notifications",
      });
    }
  }, [fetchUnreadCount]);

  const markAsRead = useCallback(async (notificationId) => {
    try {
      await markNotificationReadApi(notificationId);
      dispatch({ type: "MARK_READ", payload: notificationId });
    } catch {
      // Ignore
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    try {
      await markAllNotificationsReadApi();
      dispatch({ type: "MARK_ALL_READ" });
    } catch {
      // Ignore
    }
  }, []);

  return {
    state,
    fetchNotifications,
    fetchUnreadCount,
    markAsRead,
    markAllAsRead,
  };
};
