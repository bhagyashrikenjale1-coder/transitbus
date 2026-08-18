
import { BrowserRouter, Routes, Route } from "react-router-dom";

// ==========================================
// PAGES
// ==========================================

import Welcome from "./pages/Welcome";
import AdminLogin from "./pages/AdminLogin";
import StudentLogin from "./pages/StudentLogin";

import AdminDashboard from "./pages/AdminDashboard";
import AdminOverview from "./pages/AdminOverview";
import RecentActivity from "./pages/RecentActivity";

import StudentDashboard from "./pages/StudentDashboard";

import BusManagement from "./pages/BusManagement";
import RouteManagement from "./pages/RouteManagement";
import DriverManagement from "./pages/DriverManagement";
import StudentManagement from "./pages/StudentManagement";

// ==========================================
// NOTICE MANAGEMENT
// ==========================================

import NoticeManagement from "./pages/NoticeManagement";


// ==========================================
// APP
// ==========================================

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* ======================================
            WELCOME
        ====================================== */}

        <Route
          path="/"
          element={<Welcome />}
        />


        {/* ======================================
            LOGIN
        ====================================== */}

        <Route
          path="/admin-login"
          element={<AdminLogin />}
        />

        <Route
          path="/student-login"
          element={<StudentLogin />}
        />


        {/* ======================================
            ADMIN
        ====================================== */}

        <Route
          path="/admin-dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin-overview"
          element={<AdminOverview />}
        />

        <Route
          path="/recent-activity"
          element={<RecentActivity />}
        />


        {/* ======================================
            ADMIN MANAGEMENT
        ====================================== */}

        <Route
          path="/bus-management"
          element={<BusManagement />}
        />

        <Route
          path="/route-management"
          element={<RouteManagement />}
        />

        <Route
          path="/driver-management"
          element={<DriverManagement />}
        />

        <Route
          path="/student-management"
          element={<StudentManagement />}
        />


        {/* ======================================
            NOTICE MANAGEMENT
        ====================================== */}

        <Route
          path="/notice-management"
          element={<NoticeManagement />}
        />


        {/* ======================================
            STUDENT
        ====================================== */}

        <Route
          path="/student-dashboard"
          element={<StudentDashboard />}
        />


        {/* ======================================
            FALLBACK
        ====================================== */}

        <Route
          path="*"
          element={<Welcome />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;

