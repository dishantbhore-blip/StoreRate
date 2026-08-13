import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import AppShell from "./components/AppShell";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Stores from "./pages/Stores";
import Dashboard from "./pages/Dashboard";
import StoreDetails from "./pages/StoreDetails";
import MyRatings from "./pages/MyRatings";
import Profile from "./pages/Profile";
import OwnerDashboard from "./pages/OwnerDashboard";
import { AdminDashboard, AdminRatings, AdminStores, AdminUsers } from "./pages/AdminPages";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<AppShell />}>
                <Route path="/stores" element={<Stores />} />
                <Route path="/stores/:id" element={<StoreDetails />} />
                <Route path="/profile" element={<Profile />} />
                <Route element={<RoleRoute allowedRoles={["USER"]} />}>
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/my-ratings" element={<MyRatings />} />
                </Route>
                <Route element={<RoleRoute allowedRoles={["OWNER"]} />}>
                  <Route path="/owner" element={<OwnerDashboard />} />
                  <Route path="/owner/stores" element={<OwnerDashboard />} />
                </Route>
                <Route element={<RoleRoute allowedRoles={["ADMIN"]} />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/users" element={<AdminUsers />} />
                  <Route path="/admin/stores" element={<AdminStores />} />
                  <Route path="/admin/ratings" element={<AdminRatings />} />
                </Route>
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/stores" replace />} />
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
