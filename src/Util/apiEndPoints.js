// export const BASE_URL = "https://agriconnect-backend-v2-production.up.railway.app/api/v1.0";
export const BASE_URL = "http://localhost:8080/api/v1.0";

const CLOUDINARY_CLOUD_NAME = "dgiigrvhu";

export const API_ENDPOINTS = {
  // ================= Auth =================
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  FARMER_LOGIN: "/auth/farmer/login",
  FARMER_REGISTER: "/auth/farmer/register",
  PROVIDER_LOGIN: "/auth/service-provider/login",
  PROVIDER_REGISTER: "/auth/service-provider/register",
  ADMIN_LOGIN: "/auth/admin/login",

  // ================= Farmer =================
  PROFILE: "/profile/me",
  FARMER_DASHBOARD: "/farmer/dashboard",
  WEATHER: "/weather",
  CHATWIDGET: "/chat/send",
  SCHEMES: "/schemes",

  CROP_RECOMMENDATION: "/api/crop/recommend",
  CROP_PLANNER: "/crop-planner",
  CROP_PLANNER_GENERATE: "/crop-planner/generate",
  CROP_PLANNER_EXPORT: "/crop-planner/export",
  CULTIVATION_GUIDE_EXPORT: "/crop-planner/guide/export",

  // ================= Provider =================
  PROVIDER_DASHBOARD: "/provider/dashboard",
  PROVIDER_PROFILE: "/provider/profile",
  ADD_SERVICE: "/provider/addService",
  MY_SERVICES: "/provider/myServices",
  MY_SERVICE_DETAIL: "/provider/service",
  UPDATE_SERVICE: "/provider/updateService",
  DELETE_SERVICE: "/provider/deleteService",

  // ================= Farmer Service =================
  GET_ALL_SERVICES: "/services",
  GET_SERVICE_BY_ID: "/services",
  CREATE_ORDER: "/bookings/create-order",
  VERIFY_PAYMENT: "/bookings/verify-payment",
  MY_BOOKINGS: "/bookings/myBookings",
  CANCEL_BOOKING: "/bookings",

  // ================= Provider Booking =================
  PROVIDER_BOOKING_REQUESTS: "/bookings/provider/bookingRequests",
  PROVIDER_ALL_BOOKINGS: "/bookings/provider/allBookings",
  PROVIDER_BOOKING_DETAIL: "/bookings/provider/booking",
  ACCEPT_BOOKING: "/bookings/provider/booking",
  REJECT_BOOKING: "/bookings/provider/booking",
  COMPLETE_BOOKING: "/bookings/provider/booking",
  PROVIDER_BOOKING_HISTORY: "/bookings/provider/bookingHistory",

  // ================= Admin =================
  ADMIN_DASHBOARD: "/admin/dashboard",
  ADMIN_FARMERS: "/admin/farmers",
  ADMIN_PROVIDERS: "/admin/service-providers",
  ADMIN_SERVICES: "/admin/services",
  ADMIN_BOOKINGS: "/admin/bookings",

  // ================= Notifications =================
  NOTIFICATIONS: "/notifications",
  NOTIFICATIONS_UNREAD_COUNT: "/notifications/unread-count",
  NOTIFICATIONS_READ_ALL: "/notifications/read-all",

  // ================= Location (LGD) =================
  LOCATION_STATES: "/api/location/states",
  LOCATION_DISTRICTS: "/api/location/districts",
  LOCATION_SUBDISTRICTS: "/api/location/subdistricts",
  LOCATION_SUBDISTRICTS_BY_STATE: "/api/location/subdistricts/by-state",
  LOCATION_VILLAGES: "/api/location/villages",

  UPLOAD_IMAGES: `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
};
