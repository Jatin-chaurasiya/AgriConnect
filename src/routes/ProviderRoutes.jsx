import { Route } from "react-router-dom";

import RoleBasedRoute from "../Components/RoleBasedRoute";
import ServiceProviderLayout from "../layouts/ServiceProviderLayout";
import ProviderDashboard from "../Components/provider/ProviderDashboard";
import MyServices from "../Components/provider/MyServices";
import AddService from "../Components/provider/AddService";
import BookingRequest from "../Components/provider/BookingRequest";
import BookingHistory from "../Components/provider/BookingHistory";
import ServiceProviderProfile from "../Components/provider/ServiceProviderProfile";

const withProviderLayout = (element) => (
  <RoleBasedRoute allowedRoles={["PROVIDER"]}>
    <ServiceProviderLayout>{element}</ServiceProviderLayout>
  </RoleBasedRoute>
);

const ProviderRoutes = () => (
  <>
    <Route
      path="/provider/dashboard"
      element={withProviderLayout(<ProviderDashboard />)}
    />
    <Route
      path="/service-provider/dashboard"
      element={withProviderLayout(<ProviderDashboard />)}
    />
    <Route
      path="/provider/my-services"
      element={withProviderLayout(<MyServices />)}
    />
    <Route
      path="/provider/add-service"
      element={withProviderLayout(<AddService />)}
    />
    <Route
      path="/provider/BookingRequest"
      element={withProviderLayout(<BookingRequest />)}
    />
    <Route
      path="/provider/BookingHistory"
      element={withProviderLayout(<BookingHistory />)}
    />
    <Route
      path="/provider/profile"
      element={withProviderLayout(<ServiceProviderProfile />)}
    />
  </>
);

export default ProviderRoutes;
