import { useEffect, useState } from "react";

function AdminDashboard() {
  // ==========================================
  // ADMIN DETAILS
  // ==========================================

  const [adminName, setAdminName] = useState("Admin");
  const [adminEmail, setAdminEmail] = useState("");

  // ==========================================
  // THEME
  // ==========================================

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("adminTheme");

    if (savedTheme === "dark") {
      return true;
    }

    if (savedTheme === "light") {
      return false;
    }

    return false;
  });

  // ==========================================
  // SEARCH
  // ==========================================

  const [search, setSearch] = useState("");

  // ==========================================
  // PROFILE
  // ==========================================

  const [showProfile, setShowProfile] = useState(false);

  // ==========================================
  // LOAD ADMIN
  // ==========================================

  useEffect(() => {
    const name = localStorage.getItem("userName");
    const email = localStorage.getItem("userEmail");

    setAdminName(name || "Admin");
    setAdminEmail(email || "");
  }, []);

  // ==========================================
  // SAVE THEME
  // ==========================================

  useEffect(() => {
    localStorage.setItem(
      "adminTheme",
      darkMode ? "dark" : "light"
    );

    document.body.style.backgroundColor =
      darkMode ? "#0b0f19" : "#f5f7fb";

    document.body.style.color =
      darkMode ? "#ffffff" : "#111827";
  }, [darkMode]);

  // ==========================================
  // NAVIGATION
  // ==========================================

  const openPage = (path) => {
    window.location.href = path;
  };

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");

    window.location.href = "/";
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);

    const text = value.toLowerCase().trim();

    if (!text) {
      return;
    }

    // Direct page search
    if (text.includes("overview")) {
      openPage("/admin-overview");
      return;
    }

    if (
      text.includes("recent") ||
      text.includes("activity")
    ) {
      openPage("/recent-activity");
      return;
    }

    if (text.includes("bus")) {
      openPage("/bus-management");
      return;
    }

    if (text.includes("route")) {
      openPage("/route-management");
      return;
    }

    if (text.includes("driver")) {
      openPage("/driver-management");
      return;
    }

    if (text.includes("student")) {
      openPage("/student-management");
      return;
    }
  };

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
      "all 0.3s ease"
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

    transition:
      "all 0.3s ease"
  };

  const mutedStyle = {
    color: darkMode
      ? "#9ca3af"
      : "#6b7280"
  };

  const moduleButtonStyle = {
    width: "100%",
    padding: "14px 18px",
    border: "none",
    borderRadius: "9px",
    cursor: "pointer",
    background: darkMode
      ? "#ffffff"
      : "#111827",
    color: darkMode
      ? "#111827"
      : "#ffffff",
    fontSize: "14px",
    fontWeight: "700",
    marginTop: "15px"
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

          position: "relative"
        }}
      >

        {/* BRAND */}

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


        {/* HEADER RIGHT */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap"
          }}
        >

          {/* THEME */}

          <button
            type="button"
            onClick={() =>
              setDarkMode(!darkMode)
            }
            style={{
              padding: "10px 14px",
              borderRadius: "8px",

              border: darkMode
                ? "1px solid #374151"
                : "1px solid #d1d5db",

              background: darkMode
                ? "#111827"
                : "#ffffff",

              color: darkMode
                ? "#ffffff"
                : "#111827",

              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            {darkMode
              ? "☀️ Light"
              : "🌙 Dark"}
          </button>


          {/* PROFILE */}

          <button
            type="button"
            onClick={() =>
              setShowProfile(!showProfile)
            }
            style={{
              padding: "10px 14px",
              borderRadius: "8px",

              border: darkMode
                ? "1px solid #374151"
                : "1px solid #d1d5db",

              background: darkMode
                ? "#111827"
                : "#ffffff",

              color: darkMode
                ? "#ffffff"
                : "#111827",

              cursor: "pointer",
              fontWeight: "600"
            }}
          >
            👤 {adminName}
          </button>


          {/* LOGOUT */}

          <button
            className="back-dashboard"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </header>


      {/* ======================================
          PROFILE POPUP
      ====================================== */}

      {showProfile && (

        <div
          style={{
            position: "absolute",
            top: "85px",
            right: "30px",
            zIndex: 100,

            width: "300px",
            padding: "22px",

            borderRadius: "14px",

            boxShadow:
              "0 15px 40px rgba(0,0,0,0.18)",

            ...cardStyle
          }}
        >

          <div
            style={{
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "1px",
              opacity: 0.65,
              marginBottom: "8px"
            }}
          >
            ADMIN PROFILE
          </div>


          <h3
            style={{
              margin: "0 0 8px"
            }}
          >
            {adminName}
          </h3>


          <p
            style={{
              margin: "0 0 8px",
              ...mutedStyle
            }}
          >
            {adminEmail ||
              "Admin account"}
          </p>


          <p
            style={{
              margin: "0 0 18px",
              ...mutedStyle
            }}
          >
            Role: Administrator
          </p>


          <button
            style={moduleButtonStyle}
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      )}


      {/* ======================================
          GLOBAL SEARCH
      ====================================== */}

      <section
        style={{
          padding: "25px 5%",
          background: darkMode
            ? "#0f172a"
            : "#ffffff",

          borderBottom: darkMode
            ? "1px solid #1f2937"
            : "1px solid #e5e7eb"
        }}
      >

        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto"
          }}
        >

          <div
            style={{
              fontSize: "12px",
              fontWeight: "700",
              letterSpacing: "1px",
              marginBottom: "8px",
              opacity: 0.65
            }}
          >
            GLOBAL SEARCH
          </div>


          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="🔍 Search Overview, Bus, Route, Driver, Student or Recent Activity..."
            style={{
              width: "100%",
              boxSizing: "border-box",

              padding: "15px 18px",

              borderRadius: "10px",

              border: darkMode
                ? "1px solid #374151"
                : "1px solid #d1d5db",

              background: darkMode
                ? "#111827"
                : "#ffffff",

              color: darkMode
                ? "#ffffff"
                : "#111827",

              fontSize: "15px",
              outline: "none"
            }}
          />

        </div>

      </section>


      {/* ======================================
          HERO
      ====================================== */}

      <section
        className="bus-hero"
        style={{
          background: darkMode
            ? "#111827"
            : undefined
        }}
      >

        <div>

          <div className="hero-label">
            ADMIN DASHBOARD
          </div>


          <h1>
            Welcome,
            <br />

            <strong>
              {adminName}
            </strong>
          </h1>


          <p>
            Welcome to the TransitBus
            administration panel.
            Select a module below
            to manage your system.
          </p>

        </div>


        <div className="fleet-stat">

          <span>
            ADMIN PANEL
          </span>

          <strong>
            06
          </strong>

          <small>
            management options
          </small>

        </div>

      </section>


      {/* ======================================
          MAIN CONTENT
      ====================================== */}

      <main className="bus-content">


        {/* ======================================
            ADMIN MODULES
        ====================================== */}

        <section
          className="bus-form-card"
          style={cardStyle}
        >

          <div className="content-heading">

            <div>

              <span>
                ADMIN CONTROL CENTER
              </span>

              <h2>
                Management Modules
              </h2>

            </div>

          </div>


          <div className="dashboard-grid">


            {/* ==================================
                OVERVIEW
            ================================== */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                OV
              </div>

              <h2>
                Dashboard Overview
              </h2>

              <p style={mutedStyle}>
                View total buses, active
                buses, routes, students
                and drivers.
              </p>

              <button
                style={moduleButtonStyle}
                onClick={() =>
                  openPage(
                    "/admin-overview"
                  )
                }
              >
                Open Overview →
              </button>

            </div>


            {/* ==================================
                RECENT ACTIVITY
            ================================== */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                RA
              </div>

              <h2>
                Recent Activity
              </h2>

              <p style={mutedStyle}>
                View the latest student,
                bus, route and driver
                activities.
              </p>

              <button
                style={moduleButtonStyle}
                onClick={() =>
                  openPage(
                    "/recent-activity"
                  )
                }
              >
                View Activity →
              </button>

            </div>


            {/* ==================================
                BUS MANAGEMENT
            ================================== */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                BUS
              </div>

              <h2>
                Bus Management
              </h2>

              <p style={mutedStyle}>
                Add, edit, delete and
                manage TransitBus buses.
              </p>

              <button
                style={moduleButtonStyle}
                onClick={() =>
                  openPage(
                    "/bus-management"
                  )
                }
              >
                Manage Buses →
              </button>

            </div>


            {/* ==================================
                ROUTE MANAGEMENT
            ================================== */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                RT
              </div>

              <h2>
                Route Management
              </h2>

              <p style={mutedStyle}>
                Manage routes, stops,
                distance, time and fees.
              </p>

              <button
                style={moduleButtonStyle}
                onClick={() =>
                  openPage(
                    "/route-management"
                  )
                }
              >
                Manage Routes →
              </button>

            </div>


            {/* ==================================
                DRIVER MANAGEMENT
            ================================== */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                DR
              </div>

              <h2>
                Driver Management
              </h2>

              <p style={mutedStyle}>
                Manage driver details,
                licenses and assignments.
              </p>

              <button
                style={moduleButtonStyle}
                onClick={() =>
                  openPage(
                    "/driver-management"
                  )
                }
              >
                Manage Drivers →
              </button>

            </div>


            {/* ==================================
                STUDENT MANAGEMENT
            ================================== */}

            <div
              className="dashboard-card"
              style={cardStyle}
            >

              <div className="card-icon">
                ST
              </div>

              <h2>
                Student Management
              </h2>

              <p style={mutedStyle}>
                Add, edit, search and
                manage registered students.
              </p>

              <button
                style={moduleButtonStyle}
                onClick={() =>
                  openPage(
                    "/student-management"
                  )
                }
              >
                Manage Students →
              </button>

            </div>

          </div>

        </section>


        {/* ======================================
            QUICK NAVIGATION
        ====================================== */}

        <section
          className="bus-list-card"
          style={cardStyle}
        >

          <div className="content-heading">

            <div>

              <span>
                QUICK NAVIGATION
              </span>

              <h2>
                Select a Section
              </h2>

            </div>

          </div>


          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap"
            }}
          >

            <button
              className="back-dashboard"
              onClick={() =>
                openPage(
                  "/admin-overview"
                )
              }
            >
              Overview
            </button>


            <button
              className="back-dashboard"
              onClick={() =>
                openPage(
                  "/recent-activity"
                )
              }
            >
              Recent Activity
            </button>


            <button
              className="back-dashboard"
              onClick={() =>
                openPage(
                  "/bus-management"
                )
              }
            >
              Bus Management
            </button>


            <button
              className="back-dashboard"
              onClick={() =>
                openPage(
                  "/route-management"
                )
              }
            >
              Route Management
            </button>


            <button
              className="back-dashboard"
              onClick={() =>
                openPage(
                  "/driver-management"
                )
              }
            >
              Driver Management
            </button>


            <button
              className="back-dashboard"
              onClick={() =>
                openPage(
                  "/student-management"
                )
              }
            >
              Student Management
            </button>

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
            : undefined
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

export default AdminDashboard;