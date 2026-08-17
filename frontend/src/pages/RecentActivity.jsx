import { useEffect, useState } from "react";

const API_BASE = "http://localhost:5000/api";

function RecentActivity() {
  const [students, setStudents] = useState([]);
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("adminTheme") === "dark";
  });

  useEffect(() => {
    loadActivity();
  }, []);

  const loadActivity = async () => {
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

      const [studentRes, busRes, routeRes, driverRes] =
        await Promise.all([
          fetch(`${API_BASE}/auth/students`, { headers }),
          fetch(`${API_BASE}/buses`, { headers }),
          fetch(`${API_BASE}/routes`, { headers }),
          fetch(`${API_BASE}/drivers`, { headers }),
        ]);

      if (studentRes.ok) {
        const data = await studentRes.json();
        if (Array.isArray(data)) setStudents(data);
      }

      if (busRes.ok) {
        const data = await busRes.json();
        if (Array.isArray(data)) setBuses(data);
      }

      if (routeRes.ok) {
        const data = await routeRes.json();
        if (Array.isArray(data)) setRoutes(data);
      }

      if (driverRes.ok) {
        const data = await driverRes.json();
        if (Array.isArray(data)) setDrivers(data);
      }
    } catch (error) {
      console.error("Activity loading error:", error);
    } finally {
      setLoading(false);
    }
  };

  const activities = [];

  students.forEach((student) => {
    activities.push({
      type: "Student",
      icon: "ST",
      title: "Student Registered",
      description: student.name || "New student",
      date: student.createdAt,
    });
  });

  buses.forEach((bus) => {
    activities.push({
      type: "Bus",
      icon: "BU",
      title: "Bus Added",
      description:
        bus.busNumber ||
        bus.registrationNumber ||
        "New bus",
      date: bus.createdAt,
    });
  });

  routes.forEach((route) => {
    activities.push({
      type: "Route",
      icon: "RT",
      title: "Route Created",
      description:
        route.name ||
        `${route.source || ""} → ${route.destination || ""}`,
      date: route.createdAt,
    });
  });

  drivers.forEach((driver) => {
    activities.push({
      type: "Driver",
      icon: "DR",
      title: "Driver Registered",
      description:
        driver.name ||
        driver.driverName ||
        "New driver",
      date: driver.createdAt,
    });
  });

  activities.sort(
    (a, b) =>
      new Date(b.date || 0) -
      new Date(a.date || 0)
  );

  const pageStyle = {
    minHeight: "100vh",
    background: darkMode
      ? "#0b0f19"
      : "#f5f7fb",
    color: darkMode
      ? "#ffffff"
      : "#111827",
  };

  const cardStyle = {
    background: darkMode
      ? "#111827"
      : "#ffffff",
    border: darkMode
      ? "1px solid #1f2937"
      : "1px solid #e5e7eb",
    borderRadius: "14px",
  };

  const mutedStyle = {
    color: darkMode
      ? "#9ca3af"
      : "#6b7280",
  };

  const handleBack = () => {
    window.location.href =
      "/admin-dashboard";
  };

  return (
    <div
      className="bus-page"
      style={pageStyle}
    >
      {/* HEADER */}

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

        <div
          style={{
            display: "flex",
            gap: "10px",
          }}
        >
          <button
            type="button"
            onClick={() => {
              const newMode = !darkMode;

              setDarkMode(newMode);

              localStorage.setItem(
                "adminTheme",
                newMode ? "dark" : "light"
              );
            }}
            className="back-dashboard"
          >
            {darkMode
              ? "☀️ Light"
              : "🌙 Dark"}
          </button>

          <button
            type="button"
            className="back-dashboard"
            onClick={handleBack}
          >
            ← Dashboard
          </button>
        </div>
      </header>

      {/* HERO */}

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
            RECENT ACTIVITY
          </div>

          <h1>
            Latest
            <br />

            <strong>
              system activity.
            </strong>
          </h1>

          <p>
            View the latest student,
            bus, route and driver
            activities.
          </p>
        </div>

        <div className="fleet-stat">
          <span>
            TOTAL ACTIVITIES
          </span>

          <strong>
            {activities.length}
          </strong>

          <small>
            system records
          </small>
        </div>
      </section>

      {/* MAIN */}

      <main className="bus-content">
        <section
          className="bus-list-card"
          style={cardStyle}
        >
          <div className="content-heading">
            <div>
              <span>
                ACTIVITY LOG
              </span>

              <h2>
                Recent Activity
              </h2>
            </div>

            <button
              type="button"
              className="back-dashboard"
              onClick={loadActivity}
            >
              ↻ Refresh
            </button>
          </div>

          {loading ? (
            <div className="bus-empty">
              Loading activity...
            </div>
          ) : activities.length === 0 ? (
            <div className="bus-empty">
              No recent activity available.
            </div>
          ) : (
            <div>
              {activities.map(
                (activity, index) => (
                  <div
                    key={`${activity.type}-${index}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "18px 0",
                      borderBottom:
                        darkMode
                          ? "1px solid #1f2937"
                          : "1px solid #e5e7eb",
                    }}
                  >
                    {/* ICON */}

                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        minWidth: "48px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: darkMode
                          ? "#1f2937"
                          : "#f1f5f9",
                        fontWeight: "700",
                      }}
                    >
                      {activity.icon}
                    </div>

                    {/* DETAILS */}

                    <div
                      style={{
                        flex: 1,
                      }}
                    >
                      <strong>
                        {activity.title}
                      </strong>

                      <div
                        style={{
                          marginTop: "5px",
                          ...mutedStyle,
                        }}
                      >
                        {activity.description}
                      </div>
                    </div>

                    {/* DATE */}

                    <div
                      style={{
                        textAlign: "right",
                        ...mutedStyle,
                      }}
                    >
                      {activity.date
                        ? new Date(
                            activity.date
                          ).toLocaleDateString(
                            "en-IN"
                          )
                        : "Recently"}

                      <div
                        style={{
                          fontSize: "12px",
                          marginTop: "4px",
                        }}
                      >
                        {activity.date
                          ? new Date(
                              activity.date
                            ).toLocaleTimeString(
                              "en-IN",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )
                          : ""}
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          )}
        </section>
      </main>

      {/* FOOTER */}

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

export default RecentActivity;