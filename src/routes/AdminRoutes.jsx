import { Route } from "react-router-dom";

import RoleBasedRoute from "../Components/RoleBasedRoute";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../Components/admin/AdminDashboard";
import ManageProviders from "../Components/admin/ManageProviders";
import ManageUsers from "../Components/admin/ManageUsers";
import ManageServices from "../Components/admin/ManageServices";
import ManageBookings from "../Components/admin/ManageBookings";
import AdminReports from "../Components/admin/AdminReports";

const withAdminLayout = (element) => (
  <RoleBasedRoute allowedRoles={["ADMIN"]}>
    <AdminLayout>{element}</AdminLayout>
  </RoleBasedRoute>
);

const AdminRoutes = () => (
  <>
    <Route
      path="/admin/dashboard"
      element={withAdminLayout(<AdminDashboard />)}
    />
    <Route
      path="/admin/providers"
      element={withAdminLayout(<ManageProviders />)}
    />
    <Route
      path="/admin/service-providers"
      element={withAdminLayout(<ManageProviders />)}
    />
    <Route
      path="/admin/users"
      element={withAdminLayout(<ManageUsers />)}
    />
    <Route
      path="/admin/farmers"
      element={withAdminLayout(<ManageUsers />)}
    />
    <Route
      path="/admin/services"
      element={withAdminLayout(<ManageServices />)}
    />
    <Route
      path="/admin/bookings"
      element={withAdminLayout(<ManageBookings />)}
    />
    <Route
      path="/admin/reports"
      element={withAdminLayout(<AdminReports />)}
    />
  </>
);

export default AdminRoutes;
