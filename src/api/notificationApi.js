import axiosInstance from "../Util/axiosConfig";
import { API_ENDPOINTS } from "../Util/apiEndPoints";

export const getMyNotificationsApi = async (page = 0, size = 20) => {
  const response = await axiosInstance.get(API_ENDPOINTS.NOTIFICATIONS, {
    params: { page, size },
  });
  return response.data;
};

export const getUnreadNotificationCountApi = async () => {
  const response = await axiosInstance.get(API_ENDPOINTS.NOTIFICATIONS_UNREAD_COUNT);
  return response.data;
};

export const markNotificationReadApi = async (notificationId) => {
  const response = await axiosInstance.patch(
    `${API_ENDPOINTS.NOTIFICATIONS}/${notificationId}/read`
  );
  return response.data;
};

export const markAllNotificationsReadApi = async () => {
  const response = await axiosInstance.patch(API_ENDPOINTS.NOTIFICATIONS_READ_ALL);
  return response.data;
};
