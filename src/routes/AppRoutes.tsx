
import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import AdminLayout from "../layouts/AdminLayout";
import HostLayout from "../layouts/HostLayout";

// Pages
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import ProfilePage from "../pages/members/ProfilePage";
import MembersPage from "../pages/members/MembersPage";
import EventsPage from "../pages/events/EventsPage";
import EventDetailPage from "../pages/events/EventDetailPage";
import VenuesPage from "../pages/venues/VenuesPage";
import VenueDetailPage from "../pages/venues/VenueDetailPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import AdminPage from "../pages/admin/AdminPage";
import NotFound from "../pages/NotFound";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "../pages/auth/ResetPasswordPage";
import HostsPage from "../pages/hosts/HostsPage";
import HostDetailPage from "../pages/hosts/HostDetailPage";
import AppointmentsPage from "../pages/appointments/AppointmentsPage";
import AppointmentDetailPage from "../pages/appointments/AppointmentDetailPage";
import AppointmentNewPage from "../pages/appointments/AppointmentNewPage";
import BreizhteamAIPage from "../pages/ai/BreizhteamAIPage";

// Lazy loaded admin pages
const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));
const AdminMembers = lazy(() => import("../pages/admin/AdminMembers"));
const AdminHosts = lazy(() => import("../pages/admin/AdminHosts"));
const AdminSettings = lazy(() => import("../pages/admin/AdminSettings"));

// Loading component for lazy loaded pages
const PageLoader = () => (
  <div className="flex items-center justify-center h-full">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-breizhteam-orange"></div>
  </div>
);

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/venues" element={<VenuesPage />} />
        <Route path="/venues/:id" element={<VenueDetailPage />} />
        <Route path="/members" element={<MembersPage />} />
      </Route>

      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      {/* Protected Member Dashboard Routes */}
      <Route element={<DashboardLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
        <Route path="/appointments/:id" element={<AppointmentDetailPage />} />
        <Route path="/appointments/new" element={<AppointmentNewPage />} />
        <Route path="/ai" element={<BreizhteamAIPage />} />
      </Route>

      {/* Admin Routes - Clear separation for admin interface */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminPage />} />
        <Route 
          path="dashboard" 
          element={
            <Suspense fallback={<PageLoader />}>
              <AdminDashboard />
            </Suspense>
          } 
        />
        <Route 
          path="members" 
          element={
            <Suspense fallback={<PageLoader />}>
              <AdminMembers />
            </Suspense>
          } 
        />
        <Route 
          path="hosts" 
          element={
            <Suspense fallback={<PageLoader />}>
              <AdminHosts />
            </Suspense>
          } 
        />
        <Route 
          path="settings" 
          element={
            <Suspense fallback={<PageLoader />}>
              <AdminSettings />
            </Suspense>
          } 
        />
      </Route>

      {/* Host Routes - New section for host-specific features */}
      <Route path="/host" element={<HostLayout />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="venues" element={<VenuesPage />} />
        <Route path="appointments" element={<AppointmentsPage />} />
      </Route>

      {/* Catch-all route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
