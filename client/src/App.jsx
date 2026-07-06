import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DesktopShell from "./layouts/DesktopShell";
import ProtectedRoute from "./components/ProtectedRoute";
import { Landing, Login, Register } from "./pages/AuthPages";
import DashboardHome from "./pages/desktop/DashboardHome";
import MapPageDesktop from "./pages/desktop/MapPageDesktop";
import ReportDesktop from "./pages/desktop/ReportDesktop";
import MyIncidentsDesktop from "./pages/desktop/MyIncidentsDesktop";
import NotificationsPage from "./pages/desktop/NotificationsPage";
import ProfileDesktop from "./pages/desktop/ProfileDesktop";
import AdminIncidents from "./pages/desktop/admin/AdminIncidents";
import AdminSOS from "./pages/desktop/admin/AdminSOS";
import AdminAnalytics from "./pages/desktop/admin/AdminAnalytics";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-login" element={<Login admin />} />
        <Route element={<ProtectedRoute><DesktopShell /></ProtectedRoute>}>
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="map" element={<MapPageDesktop />} />
          <Route path="report" element={<ReportDesktop />} />
          <Route path="incidents" element={<MyIncidentsDesktop />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="profile" element={<ProfileDesktop />} />
          <Route path="admin/incidents" element={<ProtectedRoute adminOnly><AdminIncidents /></ProtectedRoute>} />
          <Route path="admin/sos" element={<ProtectedRoute adminOnly><AdminSOS /></ProtectedRoute>} />
          <Route path="admin/analytics" element={<ProtectedRoute adminOnly><AdminAnalytics /></ProtectedRoute>} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="top-right" theme="colored" />
    </BrowserRouter>
  );
}
