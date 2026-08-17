import { useEffect, useState } from "react";

const API_BASE = "http://localhost:5000/api";

function AdminOverview() {
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [students, setStudents] = useState([]);
  const [drivers, setDrivers] = useState([]);

  const [loading, setLoading] = useState(true);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("adminTheme") === "dark";
  });

  // ==========================================
  // LOAD DATA
  // ==========================================

  const loadData = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/admin-login";
        return;
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      };

      // BUSES
      try {
        const response = await fetch(
          `${API_BASE}/buses`,
          { headers }
        );

        if (response.ok) {
          const data = await response.json();

          if (Array.isArray(data)) {
            setBuses(data);
          }
        }
      } catch (error) {
        console.error("Bus error:", error);
      }

      // ROUTES
      try {
        const response = await fetch(
          `${API_BASE}/routes`,
          { headers }
        );

        if (response.ok) {
          const data = await response.json();

          if (Array.isArray(data)) {
            setRoutes(data);
          }
        }
      } catch (error) {
        console.error("Route error:", error);
      }

      // STUDENTS
      try {
        const response = await fetch(
          `${API_BASE}/auth/students`,
          { headers }
        );

        if (response.ok) {
          const data = await response.json();

          if (Array.isArray(data)) {
            setStudents(data);
          }
        }
      } catch (error) {
        console.error("Student error:", error);
      }

      // DRIVERS
      try {
        const response = await fetch(
          `${API_BASE}/drivers`,
          { headers }
        );

        if (response.ok) {
          const data = await response.json();

          if (Array.isArray(data)) {
            setDrivers(data);
          }
        }
      } catch (error) {
        console.error("Driver error:", error);
      }

    } catch (error) {
      console.error(
        "Overview loading error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOAD ON PAGE OPEN
  // ==========================================

  useEffect(() => {
    loadData();
  }, []);

  // ==========================================
  // THEME
  // ==========================================

  useEffect(() => {
    const theme =
      localStorage.getItem("adminTheme");

    setDarkMode(theme === "dark");
  }, []);

  // ==========================================
  // STYLES
  // ==========================================

  const pageStyle = {
    minHeight: "100vh",

    background: darkMode
      ? "#0b0f19"
      : "#f5f7fb",

    color: darkMode
      ? "#ffffff"
      : "#111827",

    transition:
      "all 0.3s ease",
  };

  const cardStyle = {
    background: darkMode
      ? "#111827"
      : "#ffffff",

    border: darkMode
      ? "1px solid #1f2937"
      : "1px solid #e5e7eb",

    color: darkMode
      ? "#ffffff"
      : "#111827",

    borderRadius: "14px",

    padding: "30px",

    transition:
      "all 0.3s ease",
  };

  const mutedStyle = {
    color: darkMode
      ? "#9ca3af"
      : "#6b7280",
  };

  // ==========================================
  // BACK TO DASHBOARD
  // ==========================================

  const goDashboard = () => {
    window.location.href =
      "/admin-dashboard";
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div
      className="bus-page"
      style={pageStyle}
    >

      {/* ======================================
          HEADER
      ====================================== */}

      <header
        className="bus-nav"
        style={{
          background: darkMode
            ? "#0f172a"
            : "#ffffff",

          borderBottom: darkMode
            ? "1px solid #1f2937"
            : "1px solid #e5e7eb",
        }}
      >

        <div className="brand">

          <div className="logo-icon">
            TB
          </div>

          <div>

            <div className="logo">
              TransitBus
            </div>

            <div className="brand-subtitle">
              TRANSPORT MANAGEMENT SYSTEM
            </div>

          </div>

        </div>


        <button
          className="back-dashboard"
          onClick={goDashboard}
        >
          ← Dashboard
        </button>

      </header>


      {/* ======================================
          HERO
      ====================================== */}

      <section
        className="bus-hero"
        style={{
          background: darkMode
            ? "#111827"
            : undefined,
        }}
      >

        <div>

          <div className="hero-label">
            ADMIN OVERVIEW
          </div>

          <h1>
            System
            <br />

            <strong>
              Overview
            </strong>
          </h1>

          <p>
            Quick overview of your
            TransitBus management system.
          </p>

        </div>


        <div className="fleet-stat">

          <span>
            TOTAL RECORDS
          </span>

          <strong>
            {loading
              ? "..."
              : buses.length +
                routes.length +
                students.length +
                drivers.length}
          </strong>

          <small>
            across all modules
          </small>

        </div>

      </section>


      {/* ======================================
          OVERVIEW CONTENT
      ====================================== */}

      <main className="bus-content">

        <section
          className="bus-form-card"
          style={cardStyle}
        >

          <div className="content-heading">

            <div>

              <span>
                DASHBOARD OVERVIEW
              </span>

              <h2>
                Transport Statistics
              </h2>

            </div>


            <button
              className="back-dashboard"
              onClick={loadData}
            >
              ↻ Refresh
            </button>

          </div>


          {/* ==================================
              ONLY 4 CARDS
          ================================== */}

          <div
            className="dashboard-grid"
          >

            {/* TOTAL BUSES */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                BUS
              </div>

              <h2>
                Total Buses
              </h2>

              <div
                style={{
                  fontSize: "42px",
                  fontWeight: "800",
                  marginTop: "15px",
                }}
              >
                {loading
                  ? "..."
                  : buses.length}
              </div>

              <p style={mutedStyle}>
                Registered buses
              </p>

            </div>


            {/* TOTAL ROUTES */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                RT
              </div>

              <h2>
                Total Routes
              </h2>

              <div
                style={{
                  fontSize: "42px",
                  fontWeight: "800",
                  marginTop: "15px",
                }}
              >
                {loading
                  ? "..."
                  : routes.length}
              </div>

              <p style={mutedStyle}>
                Available routes
              </p>

            </div>


            {/* TOTAL STUDENTS */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                ST
              </div>

              <h2>
                Total Students
              </h2>

              <div
                style={{
                  fontSize: "42px",
                  fontWeight: "800",
                  marginTop: "15px",
                }}
              >
                {loading
                  ? "..."
                  : students.length}
              </div>

              <p style={mutedStyle}>
                Registered students
              </p>

            </div>


            {/* TOTAL DRIVERS */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                DR
              </div>

              <h2>
                Total Drivers
              </h2>

              <div
                style={{
                  fontSize: "42px",
                  fontWeight: "800",
                  marginTop: "15px",
                }}
              >
                {loading
                  ? "..."
                  : drivers.length}
              </div>

              <p style={mutedStyle}>
                Registered drivers
              </p>

            </div>

          </div>

        </section>

      </main>


      {/* ======================================
          FOOTER
      ====================================== */}

      <footer
        className="bus-footer"
        style={{
          background: darkMode
            ? "#0f172a"
            : undefined,
        }}
      >

        <span>
          TRANSITBUS © 2026
        </span>

        <span>
          SMART TRANSPORTATION SYSTEM
        </span>

      </footer>

    </div>
  );
}

export default AdminOverview;