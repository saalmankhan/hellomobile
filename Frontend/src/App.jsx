import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./pages/Login";
import DashboardLayout from "./pages/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import User from "./pages/User";
import ProtectedRoute from "./components/ProtectedRoute";
import CustomerProduct from "./pages/CustomerProduct";
import Order from "./pages/Order";
import Profile from "./pages/Profile";

const App = () => {
  const { user } = useSelector((store) => store.auth);

  return (
    <Routes>
      {/* ================= PUBLIC ROUTE ================= */}
      <Route path="/login" element={<Login />} />

      {/* ================= ADMIN ROUTES ================= */}
      <Route
        element={
          <ProtectedRoute user={user} allowedRoles={["admin"]}>
            <DashboardLayout role="admin" />
          </ProtectedRoute>
        }
      >
        <Route path="/admin-dashboard" element={<Dashboard />} />
        <Route path="/admin-dashboard/products" element={<Products />} />
        <Route path="/admin-dashboard/categories" element={<Categories />} />
        <Route path="/admin-dashboard/orders" element={<Order />} />
        <Route path="/admin-dashboard/users" element={<User />} />
      </Route>

      {/* ================= CUSTOMER ROUTES ================= */}
      <Route
        element={
          <ProtectedRoute user={user} allowedRoles={["customer"]}>
            <DashboardLayout role="customer" />
          </ProtectedRoute>
        }
      >
        <Route path="/customer-dashboard" element={<CustomerProduct />} />
        <Route
          path="/customer-dashboard/products"
          element={<CustomerProduct />}
        />
        <Route path="/customer-dashboard/orders" element={<Order />} />
        <Route path="/customer-dashboard/profile" element={<Profile />} />
      </Route>

      {/* ================= CATCH ALL ================= */}
      <Route
        path="*"
        element={
          user ? (
            user.role === "admin" ? (
              <Navigate to="/admin-dashboard" />
            ) : (
              <Navigate to="/customer-dashboard" />
            )
          ) : (
            <Navigate to="/login" />
          )
        }
      />
    </Routes>
  );
};

export default App;
