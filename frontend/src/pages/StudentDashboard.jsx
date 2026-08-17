
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  // ==========================================
  // STUDENT DETAILS
  // ==========================================

  const [studentName, setStudentName] = useState("Student");
  const [studentEmail, setStudentEmail] = useState("");
  const [studentBranch, setStudentBranch] = useState("");
  const [studentRoute, setStudentRoute] = useState("");

  // ==========================================
  // THEME
  // ==========================================

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("studentTheme") === "dark";
  });

  // ==========================================
  // PROFILE
  // ==========================================

  const [showProfile, setShowProfile] = useState(false);

  // ==========================================
  // LOAD STUDENT DATA
  // ==========================================

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("userRole");

    // If student is not logged in
    if (!token || role !== "student") {
      navigate("/student-login");
      return;
    }

    setStudentName(
      localStorage.getItem("userName") || "Student"
    );

    setStudentEmail(
      localStorage.getItem("userEmail") || ""
    );

    setStudentBranch(
      localStorage.getItem("userBranch") || ""
    );

    setStudentRoute(
      localStorage.getItem("userRoute") || ""
    );
  }, [navigate]);

  // ==========================================
  // THEME
  // ==========================================

  useEffect(() => {
    localStorage.setItem(
      "studentTheme",
      darkMode ? "dark" : "light"
    );

    document.body.style.backgroundColor = darkMode
      ? "#0b0f19"
      : "#f5f7fb";

    document.body.style.color = darkMode
      ? "#ffffff"
      : "#111827";
  }, [darkMode]);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userBranch");
    localStorage.removeItem("userRoute");

    navigate("/");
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
    transition: "all 0.3s ease",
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

    boxShadow: darkMode
      ? "0 10px 30px rgba(0,0,0,0.20)"
      : "0 10px 30px rgba(0,0,0,0.06)",
  };

  const infoStyle = {
    ...cardStyle,
    padding: "24px",
  };

  const labelStyle = {
    fontSize: "12px",
    fontWeight: "700",
    letterSpacing: "1px",
    opacity: 0.6,
    marginBottom: "10px",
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

          position: "relative",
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
              STUDENT TRANSPORTATION SYSTEM
            </div>

          </div>

        </div>


        {/* HEADER BUTTONS */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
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
              fontWeight: "600",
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
              fontWeight: "600",
            }}
          >
            👤 {studentName}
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

            ...cardStyle,
          }}
        >

          <div style={labelStyle}>
            STUDENT PROFILE
          </div>

          <h3
            style={{
              margin: "0 0 10px",
            }}
          >
            {studentName}
          </h3>

          <p
            style={{
              margin: "0 0 10px",
              opacity: 0.65,
            }}
          >
            {studentEmail || "Email not available"}
          </p>

          <p
            style={{
              margin: "0 0 18px",
              opacity: 0.65,
            }}
          >
            Role: Student
          </p>

          <button
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "12px",
              border: "none",
              borderRadius: "8px",

              background: darkMode
                ? "#ffffff"
                : "#111827",

              color: darkMode
                ? "#111827"
                : "#ffffff",

              cursor: "pointer",
              fontWeight: "700",
            }}
          >
            Logout
          </button>

        </div>

      )}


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
            STUDENT DASHBOARD
          </div>

          <h1>
            Welcome,
            <br />

            <strong>
              {studentName}
            </strong>
          </h1>

          <p>
            Welcome to your TransitBus
            student transportation dashboard.
            Here you can view your personal
            transportation information.
          </p>

        </div>


        <div className="fleet-stat">

          <span>
            STUDENT PORTAL
          </span>

          <strong>
            TB
          </strong>

          <small>
            Transportation Information
          </small>

        </div>

      </section>


      {/* ======================================
          MAIN
      ====================================== */}

      <main className="bus-content">

        {/* ======================================
            MY INFORMATION
        ====================================== */}

        <section
          className="bus-form-card"
          style={cardStyle}
        >

          <div className="content-heading">

            <div>

              <span>
                STUDENT INFORMATION
              </span>

              <h2>
                My Information
              </h2>

            </div>

          </div>


          {/* INFORMATION CARDS */}

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(240px, 1fr))",

              gap: "20px",
              marginTop: "25px",
            }}
          >

            {/* NAME */}

            <div style={infoStyle}>

              <div style={labelStyle}>
                STUDENT NAME
              </div>

              <div
                style={{
                  fontSize: "22px",
                  fontWeight: "800",
                }}
              >
                {studentName}
              </div>

            </div>


            {/* EMAIL */}

            <div style={infoStyle}>

              <div style={labelStyle}>
                EMAIL ADDRESS
              </div>

              <div
                style={{
                  fontSize: "17px",
                  fontWeight: "700",
                  wordBreak: "break-word",
                }}
              >
                {studentEmail ||
                  "Not Available"}
              </div>

            </div>


            {/* BRANCH */}

            <div style={infoStyle}>

              <div style={labelStyle}>
                BRANCH
              </div>

              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                }}
              >
                {studentBranch ||
                  "Not Assigned Yet"}
              </div>

            </div>


            {/* ROUTE */}

            <div style={infoStyle}>

              <div style={labelStyle}>
                BUS ROUTE
              </div>

              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                }}
              >
                {studentRoute ||
                  "Not Assigned Yet"}
              </div>

            </div>


            {/* ROLE */}

            <div style={infoStyle}>

              <div style={labelStyle}>
                ACCOUNT TYPE
              </div>

              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                }}
              >
                Student
              </div>

            </div>


            {/* STATUS */}

            <div style={infoStyle}>

              <div style={labelStyle}>
                TRANSPORT STATUS
              </div>

              <div
                style={{
                  fontSize: "20px",
                  fontWeight: "800",
                }}
              >
                {studentRoute
                  ? "Assigned"
                  : "Not Assigned"}
              </div>

            </div>

          </div>

        </section>


        {/* ======================================
            COLLEGE TRANSPORT
        ====================================== */}

        <section
          className="bus-list-card"
          style={cardStyle}
        >

          <div className="content-heading">

            <div>

              <span>
                COLLEGE TRANSPORT
              </span>

              <h2>
                My Transportation
              </h2>

            </div>

          </div>


          <div
            style={{
              marginTop: "20px",
              padding: "25px",

              borderRadius: "12px",

              background: darkMode
                ? "#0f172a"
                : "#f8fafc",

              border: darkMode
                ? "1px solid #1f2937"
                : "1px solid #e5e7eb",
            }}
          >

            <p
              style={{
                marginTop: 0,
                lineHeight: "1.7",
                opacity: 0.7,
              }}
            >
              Your college bus transportation
              details are managed by the
              administrator.
            </p>


            <div
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(220px, 1fr))",

                gap: "20px",
                marginTop: "20px",
              }}
            >

              <div>

                <div style={labelStyle}>
                  BRANCH
                </div>

                <strong
                  style={{
                    fontSize: "19px",
                  }}
                >
                  {studentBranch ||
                    "Not Assigned Yet"}
                </strong>

              </div>


              <div>

                <div style={labelStyle}>
                  ROUTE
                </div>

                <strong
                  style={{
                    fontSize: "19px",
                  }}
                >
                  {studentRoute ||
                    "Not Assigned Yet"}
                </strong>

              </div>

            </div>

          </div>

        </section>


        {/* ======================================
            INFORMATION NOTE
        ====================================== */}

        <section
          className="bus-list-card"
          style={cardStyle}
        >

          <div className="content-heading">

            <div>

              <span>
                TRANSITBUS
              </span>

              <h2>
                Student Portal
              </h2>

            </div>

          </div>


          <div
            style={{
              marginTop: "20px",
              padding: "20px",
              borderRadius: "10px",

              background: darkMode
                ? "#0f172a"
                : "#f8fafc",

              border: darkMode
                ? "1px solid #1f2937"
                : "1px solid #e5e7eb",
            }}
          >

            <p
              style={{
                margin: 0,
                lineHeight: "1.7",
                opacity: 0.7,
              }}
            >
              This dashboard displays your
              registered student information
              and college transportation details.
              Branch and route are assigned by
              the administrator.
            </p>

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
          STUDENT TRANSPORTATION SYSTEM
        </span>

      </footer>

    </div>
  );
}

export default StudentDashboard;
