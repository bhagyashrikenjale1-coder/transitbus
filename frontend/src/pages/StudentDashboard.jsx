import { useEffect, useState } from "react";

const PROFILE_API =
  "http://localhost:5000/api/auth/profile";

const NOTICE_API =
  "http://localhost:5000/api/notices/student";

function StudentDashboard() {

  // ==========================================
  // STUDENT
  // ==========================================

  const [student, setStudent] = useState(null);

  // ==========================================
  // PROFILE
  // ==========================================

  const [showProfile, setShowProfile] =
    useState(false);

  // ==========================================
  // NOTICES
  // ==========================================

  const [notices, setNotices] = useState([]);

  const [showNotices, setShowNotices] =
    useState(false);

  const [noticeLoading, setNoticeLoading] =
    useState(false);

  const [noticeError, setNoticeError] =
    useState("");

  // ==========================================
  // THEME
  // ==========================================

  const [darkMode, setDarkMode] = useState(() => {
    return (
      localStorage.getItem("studentTheme") ===
      "dark"
    );
  });

  // ==========================================
  // LOAD STUDENT
  // ==========================================

  useEffect(() => {
    loadStudentProfile();
  }, []);

  // ==========================================
  // LOAD NOTICES
  // ==========================================

  useEffect(() => {
    loadNotices();
  }, []);

  // ==========================================
  // LOAD STUDENT PROFILE
  // ==========================================

  const loadStudentProfile = async () => {

    try {

      const token =
        localStorage.getItem("token");

      if (!token) {
        window.location.href =
          "/student-login";
        return;
      }

      const response = await fetch(
        PROFILE_API,
        {
          method: "GET",

          headers: {
            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "application/json",
          },
        }
      );

      const data =
        await response.json();

      console.log(
        "STUDENT PROFILE RESPONSE:",
        JSON.stringify(
          data,
          null,
          2
        )
      );

      if (!response.ok) {
        throw new Error(
          data.message ||
          "Unable to load student profile"
        );
      }

      const studentData =
        data.student || data;

      // ==========================================
      // DRIVER OBJECT
      // ==========================================

      const driverObject =
        studentData.driver ||
        studentData.assignedDriver ||
        null;

      // ==========================================
      // ROUTE
      // ==========================================

      let routeName = "";

      if (studentData.routeName) {

        routeName =
          studentData.routeName;

      } else if (
        studentData.route &&
        typeof studentData.route ===
          "object"
      ) {

        routeName =
          studentData.route.name || "";

      } else if (
        studentData.route
      ) {

        routeName =
          studentData.route;

      } else {

        routeName =
          localStorage.getItem(
            "studentRoute"
          ) || "";
      }

      // ==========================================
      // ROUTE FEE
      // ==========================================

      let routeFee = "";

      if (
        studentData.routeFee !==
          undefined &&
        studentData.routeFee !==
          null &&
        studentData.routeFee !== ""
      ) {

        routeFee =
          studentData.routeFee;

      } else if (
        studentData.fee !==
          undefined &&
        studentData.fee !==
          null &&
        studentData.fee !== ""
      ) {

        routeFee =
          studentData.fee;

      } else {

        routeFee =
          localStorage.getItem(
            "studentFee"
          ) || "";
      }

      // ==========================================
      // DRIVER NAME
      // ==========================================

      const driverName =
        studentData.driverName ||
        studentData.driver?.name ||
        studentData.assignedDriver?.name ||
        driverObject?.name ||
        localStorage.getItem(
          "driverName"
        ) ||
        "";

      // ==========================================
      // DRIVER MOBILE
      // ==========================================

      const driverMobile =
        studentData.driverMobile ||
        studentData.driverPhone ||
        studentData.driver?.phone ||
        studentData.assignedDriver?.phone ||
        driverObject?.phone ||
        localStorage.getItem(
          "driverMobile"
        ) ||
        "";

      // ==========================================
      // FINAL STUDENT
      // ==========================================

      const finalStudent = {

        name:
          studentData.name ||
          localStorage.getItem(
            "userName"
          ) ||
          "",

        email:
          studentData.email ||
          localStorage.getItem(
            "userEmail"
          ) ||
          "",

        branch:
          studentData.branch ||
          localStorage.getItem(
            "studentBranch"
          ) ||
          "",

        route:
          routeName,

        fee:
          routeFee,

        driverName:
          driverName,

        driverMobile:
          driverMobile,
      };

      console.log(
        "FINAL STUDENT DATA:",
        JSON.stringify(
          finalStudent,
          null,
          2
        )
      );

      setStudent(finalStudent);

      // ==========================================
      // SAVE DATA
      // ==========================================

      localStorage.setItem(
        "studentData",
        JSON.stringify(
          finalStudent
        )
      );

      localStorage.setItem(
        "userName",
        finalStudent.name
      );

      localStorage.setItem(
        "userEmail",
        finalStudent.email
      );

      localStorage.setItem(
        "studentBranch",
        finalStudent.branch
      );

      localStorage.setItem(
        "studentRoute",
        finalStudent.route
      );

      localStorage.setItem(
        "studentFee",
        finalStudent.fee ?? ""
      );

      localStorage.setItem(
        "driverName",
        finalStudent.driverName
      );

      localStorage.setItem(
        "driverMobile",
        finalStudent.driverMobile
      );

    } catch (error) {

      console.error(
        "STUDENT PROFILE ERROR:",
        error
      );

      loadStudentFromStorage();
    }
  };

  // ==========================================
  // STORAGE FALLBACK
  // ==========================================

  const loadStudentFromStorage = () => {

    const savedStudent =
      localStorage.getItem(
        "studentData"
      );

    if (savedStudent) {

      try {

        const data =
          JSON.parse(
            savedStudent
          );

        setStudent({

          name:
            data.name ||
            localStorage.getItem(
              "userName"
            ) ||
            "",

          email:
            data.email ||
            localStorage.getItem(
              "userEmail"
            ) ||
            "",

          branch:
            data.branch ||
            localStorage.getItem(
              "studentBranch"
            ) ||
            "",

          route:
            data.route ||
            localStorage.getItem(
              "studentRoute"
            ) ||
            "",

          fee:
            data.fee !==
              undefined &&
            data.fee !==
              null
              ? data.fee
              : localStorage.getItem(
                  "studentFee"
                ) || "",

          driverName:
            data.driverName ||
            localStorage.getItem(
              "driverName"
            ) ||
            "",

          driverMobile:
            data.driverMobile ||
            localStorage.getItem(
              "driverMobile"
            ) ||
            "",
        });

        return;

      } catch (error) {

        console.error(
          "Saved student data error:",
          error
        );
      }
    }

    setStudent({

      name:
        localStorage.getItem(
          "userName"
        ) || "",

      email:
        localStorage.getItem(
          "userEmail"
        ) || "",

      branch:
        localStorage.getItem(
          "studentBranch"
        ) || "",

      route:
        localStorage.getItem(
          "studentRoute"
        ) || "",

      fee:
        localStorage.getItem(
          "studentFee"
        ) || "",

      driverName:
        localStorage.getItem(
          "driverName"
        ) || "",

      driverMobile:
        localStorage.getItem(
          "driverMobile"
        ) || "",
    });
  };

  // ==========================================
  // LOAD NOTICES
  // ==========================================

  const loadNotices = async () => {

    try {

      setNoticeLoading(true);
      setNoticeError("");

      const token =
        localStorage.getItem("token");

      if (!token) {
        return;
      }

      const response = await fetch(
        NOTICE_API,
        {
          method: "GET",

          headers: {
            Authorization:
              `Bearer ${token}`,

            "Content-Type":
              "application/json",
          },
        }
      );

      const data =
        await response.json();

      console.log(
        "NOTICE RESPONSE:",
        JSON.stringify(
          data,
          null,
          2
        )
      );

      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to load notices"
        );
      }

      // Backend can return:
      // [notice1, notice2]

      // or:
      // { notices: [...] }

      const noticeList =
        Array.isArray(data)
          ? data
          : data.notices || [];

      setNotices(noticeList);

    } catch (error) {

      console.error(
        "NOTICE LOAD ERROR:",
        error
      );

      setNoticeError(
        error.message ||
        "Unable to load notices"
      );

      setNotices([]);

    } finally {

      setNoticeLoading(false);
    }
  };

  // ==========================================
  // TOGGLE NOTICES
  // ==========================================

  const handleNoticeClick = () => {

    setShowNotices(
      !showNotices
    );

    setShowProfile(false);
  };

  // ==========================================
  // TOGGLE PROFILE
  // ==========================================

  const handleProfileClick = () => {

    setShowProfile(
      !showProfile
    );

    setShowNotices(false);
  };

  // ==========================================
  // DARK MODE
  // ==========================================

  useEffect(() => {

    localStorage.setItem(
      "studentTheme",
      darkMode
        ? "dark"
        : "light"
    );

    document.body.style.backgroundColor =
      darkMode
        ? "#0b0f19"
        : "#f5f7fb";

    document.body.style.color =
      darkMode
        ? "#ffffff"
        : "#111827";

  }, [darkMode]);

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {

    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "userRole"
    );

    localStorage.removeItem(
      "userId"
    );

    localStorage.removeItem(
      "userName"
    );

    localStorage.removeItem(
      "userEmail"
    );

    localStorage.removeItem(
      "studentBranch"
    );

    localStorage.removeItem(
      "studentRoute"
    );

    localStorage.removeItem(
      "studentFee"
    );

    localStorage.removeItem(
      "studentData"
    );

    localStorage.removeItem(
      "driverName"
    );

    localStorage.removeItem(
      "driverMobile"
    );

    window.location.href = "/";
  };

  // ==========================================
  // STYLES
  // ==========================================

  const pageStyle = {

    minHeight: "100vh",

    background:
      darkMode
        ? "#0b0f19"
        : "#f5f7fb",

    color:
      darkMode
        ? "#ffffff"
        : "#111827",

    transition:
      "all 0.3s ease",
  };

  const cardStyle = {

    background:
      darkMode
        ? "#111827"
        : "#ffffff",

    border:
      darkMode
        ? "1px solid #1f2937"
        : "1px solid #e5e7eb",

    color:
      darkMode
        ? "#ffffff"
        : "#111827",

    borderRadius:
      "14px",

    transition:
      "all 0.3s ease",
  };

  const mutedStyle = {

    color:
      darkMode
        ? "#9ca3af"
        : "#6b7280",
  };

  const profileRowStyle = {

    padding: "16px",

    borderRadius: "10px",

    background:
      darkMode
        ? "#0f172a"
        : "#f8fafc",

    border:
      darkMode
        ? "1px solid #1f2937"
        : "1px solid #e5e7eb",

    marginBottom: "12px",
  };

  // ==========================================
  // BLUE BUTTON
  // ==========================================

  const blueButtonStyle = {

    width: "100%",

    padding:
      "14px 18px",

    border: "none",

    borderRadius: "9px",

    cursor: "pointer",

    background: "#2563eb",

    color: "#ffffff",

    fontSize: "14px",

    fontWeight: "700",

    marginTop: "15px",

    transition:
      "all 0.2s ease",
  };

  // ==========================================
  // BLACK LOGOUT
  // ==========================================

  const logoutStyle = {

    padding:
      "10px 16px",

    border: "none",

    borderRadius: "8px",

    cursor: "pointer",

    background: "#111111",

    color: "#ffffff",

    fontSize: "14px",

    fontWeight: "700",
  };

  // ==========================================
  // NOTICE CARD
  // ==========================================

  const noticeCardStyle = {

    padding: "18px",

    borderRadius: "12px",

    background:
      darkMode
        ? "#0f172a"
        : "#f8fafc",

    border:
      darkMode
        ? "1px solid #1f2937"
        : "1px solid #e5e7eb",

    marginBottom: "14px",
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (!student) {

    return (

      <div
        style={{
          minHeight: "100vh",

          display:
            "flex",

          alignItems:
            "center",

          justifyContent:
            "center",

          background:
            darkMode
              ? "#0b0f19"
              : "#f5f7fb",

          color:
            darkMode
              ? "#ffffff"
              : "#111827",
        }}
      >

        Loading student dashboard...

      </div>
    );
  }

  // ==========================================
  // UI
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

          background:
            darkMode
              ? "#0f172a"
              : "#ffffff",

          borderBottom:
            darkMode
              ? "1px solid #1f2937"
              : "1px solid #e5e7eb",
        }}
      >

        {/* BRAND */}

        <div className="brand">

          <div
            className="logo-icon"
            style={{
              background:
                "#2563eb",

              color:
                "#ffffff",
            }}
          >
            TB
          </div>

          <div>

            <div className="logo">
              TransitBus
            </div>

            <div className="brand-subtitle">
              STUDENT TRANSPORTATION PORTAL
            </div>

          </div>

        </div>

        {/* HEADER RIGHT */}

        <div
          style={{
            display:
              "flex",

            alignItems:
              "center",

            gap:
              "10px",

            flexWrap:
              "wrap",
          }}
        >

          {/* DARK MODE */}

          <button
            type="button"
            onClick={() =>
              setDarkMode(
                !darkMode
              )
            }
            style={{

              padding:
                "10px 14px",

              borderRadius:
                "8px",

              border:
                darkMode
                  ? "1px solid #374151"
                  : "1px solid #d1d5db",

              background:
                darkMode
                  ? "#111827"
                  : "#ffffff",

              color:
                darkMode
                  ? "#ffffff"
                  : "#111827",

              cursor:
                "pointer",

              fontWeight:
                "600",
            }}
          >

            {darkMode
              ? "☀️ Light"
              : "🌙 Dark"}

          </button>

          {/* PROFILE */}

          <button
            type="button"
            onClick={
              handleProfileClick
            }
            style={{

              padding:
                "10px 14px",

              borderRadius:
                "8px",

              border:
                darkMode
                  ? "1px solid #374151"
                  : "1px solid #d1d5db",

              background:
                darkMode
                  ? "#111827"
                  : "#ffffff",

              color:
                darkMode
                  ? "#ffffff"
                  : "#111827",

              cursor:
                "pointer",

              fontWeight:
                "600",
            }}
          >

            👤{" "}
            {student.name ||
              "Student"}

          </button>

          {/* LOGOUT */}

          <button
            type="button"
            onClick={
              handleLogout
            }
            style={
              logoutStyle
            }
          >
            Logout
          </button>

        </div>

      </header>

      {/* ======================================
          HERO
      ====================================== */}

      <section
        className="bus-hero"
        style={{
          background:
            darkMode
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
              {student.name ||
                "Student"}
            </strong>

          </h1>

          <p>
            View your personal
            transportation information
            through TransitBus.
          </p>

        </div>

      </section>

      {/* ======================================
          MAIN
      ====================================== */}

      <main
        className="bus-content"
      >

        <section
          className="bus-form-card"
          style={cardStyle}
        >

          <div
            className="content-heading"
          >

            <div>

              <span>
                STUDENT CONTROL CENTER
              </span>

              <h2>
                My Dashboard
              </h2>

            </div>

          </div>

          {/* ==================================
              DASHBOARD BOXES
          ================================== */}

          {!showProfile &&
            !showNotices && (

            <div
              className="dashboard-grid"
            >

              {/* ==============================
                  MY PROFILE BOX
              ============================== */}

              <div
                className="dashboard-card"
                style={cardStyle}
              >

                <div className="card-icon">
                  MP
                </div>

                <h2>
                  My Profile
                </h2>

                <p
                  style={
                    mutedStyle
                  }
                >
                  View your personal
                  and transportation
                  information.
                </p>

                <button
                  type="button"
                  style={
                    blueButtonStyle
                  }
                  onClick={
                    handleProfileClick
                  }
                >
                  Open My Profile →
                </button>

              </div>

              {/* ==============================
                  NOTICES BOX
              ============================== */}

              <div
                className="dashboard-card"
                style={cardStyle}
              >

                <div className="card-icon">
                  📢
                </div>

                <h2>
                  Notices
                </h2>

                <p
                  style={
                    mutedStyle
                  }
                >
                  View important
                  announcements and
                  updates from admin.
                </p>

                <button
                  type="button"
                  style={
                    blueButtonStyle
                  }
                  onClick={
                    handleNoticeClick
                  }
                >
                  View Notices →
                </button>

              </div>

            </div>
          )}

          {/* ==================================
              PROFILE SECTION
          ================================== */}

          {showProfile && (

            <div
              style={{
                marginTop:
                  "20px",
              }}
            >

              <div
                style={{
                  marginBottom:
                    "20px",
                }}
              >

                <h2
                  style={{
                    margin:
                      "0 0 6px",
                  }}
                >
                  My Profile
                </h2>

                <p
                  style={{
                    margin:
                      0,

                    ...mutedStyle,
                  }}
                >
                  Your registered
                  transportation
                  information.
                </p>

              </div>

              {/* NAME */}

              <div
                style={
                  profileRowStyle
                }
              >

                <div
                  style={{
                    fontSize:
                      "11px",

                    fontWeight:
                      "700",

                    opacity:
                      0.6,

                    marginBottom:
                      "6px",
                  }}
                >
                  MY NAME
                </div>

                <div
                  style={{
                    fontSize:
                      "17px",

                    fontWeight:
                      "700",
                  }}
                >
                  {student.name ||
                    "Not available"}
                </div>

              </div>

              {/* EMAIL */}

              <div
                style={
                  profileRowStyle
                }
              >

                <div
                  style={{
                    fontSize:
                      "11px",

                    fontWeight:
                      "700",

                    opacity:
                      0.6,

                    marginBottom:
                      "6px",
                  }}
                >
                  MY EMAIL
                </div>

                <div
                  style={{
                    fontSize:
                      "16px",

                    fontWeight:
                      "600",
                  }}
                >
                  {student.email ||
                    "Not available"}
                </div>

              </div>

              {/* BRANCH */}

              <div
                style={
                  profileRowStyle
                }
              >

                <div
                  style={{
                    fontSize:
                      "11px",

                    fontWeight:
                      "700",

                    opacity:
                      0.6,

                    marginBottom:
                      "6px",
                  }}
                >
                  MY BRANCH
                </div>

                <div
                  style={{
                    fontSize:
                      "16px",

                    fontWeight:
                      "600",
                  }}
                >
                  {student.branch ||
                    "Not assigned"}
                </div>

              </div>

              {/* ROUTE */}

              <div
                style={
                  profileRowStyle
                }
              >

                <div
                  style={{
                    fontSize:
                      "11px",

                    fontWeight:
                      "700",

                    opacity:
                      0.6,

                    marginBottom:
                      "6px",
                  }}
                >
                  MY ROUTE NAME
                </div>

                <div
                  style={{
                    fontSize:
                      "16px",

                    fontWeight:
                      "700",
                  }}
                >
                  {student.route ||
                    "Not assigned"}
                </div>

              </div>

              {/* FEE */}

              <div
                style={
                  profileRowStyle
                }
              >

                <div
                  style={{
                    fontSize:
                      "11px",

                    fontWeight:
                      "700",

                    opacity:
                      0.6,

                    marginBottom:
                      "6px",
                  }}
                >
                  MY ROUTE FEE
                </div>

                <div
                  style={{
                    fontSize:
                      "20px",

                    fontWeight:
                      "800",
                  }}
                >
                  {student.fee !==
                    undefined &&
                  student.fee !==
                    null &&
                  student.fee !== ""
                    ? `₹${student.fee}`
                    : "Not assigned"}
                </div>

              </div>

              {/* DRIVER */}

              <div
                style={
                  profileRowStyle
                }
              >

                <div
                  style={{
                    fontSize:
                      "11px",

                    fontWeight:
                      "700",

                    opacity:
                      0.6,

                    marginBottom:
                      "6px",
                  }}
                >
                  MY DRIVER NAME
                </div>

                <div
                  style={{
                    fontSize:
                      "16px",

                    fontWeight:
                      "700",
                  }}
                >
                  {student.driverName ||
                    "Not assigned"}
                </div>

              </div>

              {/* DRIVER MOBILE */}

              <div
                style={
                  profileRowStyle
                }
              >

                <div
                  style={{
                    fontSize:
                      "11px",

                    fontWeight:
                      "700",

                    opacity:
                      0.6,

                    marginBottom:
                      "6px",
                  }}
                >
                  MY DRIVER MOBILE NUMBER
                </div>

                <div
                  style={{
                    fontSize:
                      "16px",

                    fontWeight:
                      "700",
                  }}
                >
                  {student.driverMobile ||
                    "Not assigned"}
                </div>

              </div>

              {/* BACK */}

              <button
                type="button"
                style={{
                  ...blueButtonStyle,
                  width:
                    "auto",
                  padding:
                    "11px 18px",
                }}
                onClick={() =>
                  setShowProfile(
                    false
                  )
                }
              >
                ← Back to Dashboard
              </button>

            </div>
          )}

          {/* ==================================
              NOTICES SECTION
          ================================== */}

          {showNotices && (

            <div
              style={{
                marginTop:
                  "20px",
              }}
            >

              <div
                style={{
                  display:
                    "flex",

                  justifyContent:
                    "space-between",

                  alignItems:
                    "center",

                  gap:
                    "15px",

                  marginBottom:
                    "20px",

                  flexWrap:
                    "wrap",
                }}
              >

                <div>

                  <h2
                    style={{
                      margin:
                        "0 0 6px",
                    }}
                  >
                    📢 Notices
                  </h2>

                  <p
                    style={{
                      margin:
                        0,

                      ...mutedStyle,
                    }}
                  >
                    Important announcements
                    from TransitBus admin.
                  </p>

                </div>

                <button
                  type="button"
                  style={{
                    ...blueButtonStyle,

                    width:
                      "auto",

                    marginTop:
                      "0",
                  }}
                  onClick={
                    loadNotices
                  }
                >
                  🔄 Refresh
                </button>

              </div>

              {/* NOTICE ERROR */}

              {noticeError && (

                <div
                  style={{
                    padding:
                      "14px",

                    borderRadius:
                      "10px",

                    background:
                      darkMode
                        ? "#3f1d1d"
                        : "#fef2f2",

                    border:
                      "1px solid #ef4444",

                    color:
                      darkMode
                        ? "#fecaca"
                        : "#b91c1c",

                    marginBottom:
                      "15px",
                  }}
                >

                  {noticeError}

                </div>
              )}

              {/* LOADING */}

              {noticeLoading && (

                <div
                  style={{
                    padding:
                      "25px",

                    textAlign:
                      "center",

                    ...mutedStyle,
                  }}
                >
                  Loading notices...
                </div>
              )}

              {/* NO NOTICES */}

              {!noticeLoading &&
                !noticeError &&
                notices.length === 0 && (

                <div
                  style={{
                    padding:
                      "40px 20px",

                    textAlign:
                      "center",

                    borderRadius:
                      "12px",

                    background:
                      darkMode
                        ? "#0f172a"
                        : "#f8fafc",

                    border:
                      darkMode
                        ? "1px solid #1f2937"
                        : "1px solid #e5e7eb",
                  }}
                >

                  <div
                    style={{
                      fontSize:
                        "38px",

                      marginBottom:
                        "10px",
                    }}
                  >
                    📭
                  </div>

                  <h3
                    style={{
                      margin:
                        "0 0 8px",
                    }}
                  >
                    No notices available
                  </h3>

                  <p
                    style={{
                      margin:
                        0,

                      ...mutedStyle,
                    }}
                  >
                    There are no active
                    notices right now.
                  </p>

                </div>
              )}

              {/* NOTICE LIST */}

              {!noticeLoading &&
                notices.length > 0 && (

                <div>

                  {notices.map(
                    (notice) => (

                    <div
                      key={
                        notice._id
                      }
                      style={
                        noticeCardStyle
                      }
                    >

                      {/* NOTICE HEADER */}

                      <div
                        style={{
                          display:
                            "flex",

                          justifyContent:
                            "space-between",

                          alignItems:
                            "flex-start",

                          gap:
                            "15px",

                          flexWrap:
                            "wrap",

                          marginBottom:
                            "10px",
                        }}
                      >

                        <h3
                          style={{
                            margin:
                              0,

                            fontSize:
                              "18px",
                          }}
                        >
                          📢{" "}
                          {notice.title}
                        </h3>

                        {notice.type && (

                          <span
                            style={{
                              background:
                                "#2563eb",

                              color:
                                "#ffffff",

                              padding:
                                "5px 10px",

                              borderRadius:
                                "20px",

                              fontSize:
                                "11px",

                              fontWeight:
                                "700",
                            }}
                          >
                            {notice.type}
                          </span>
                        )}

                      </div>

                      {/* MESSAGE */}

                      <p
                        style={{
                          margin:
                            "0 0 12px",

                          lineHeight:
                            "1.6",

                          ...mutedStyle,
                        }}
                      >
                        {notice.message}
                      </p>

                      {/* FOOTER */}

                      <div
                        style={{
                          display:
                            "flex",

                          justifyContent:
                            "space-between",

                          alignItems:
                            "center",

                          gap:
                            "10px",

                          flexWrap:
                            "wrap",

                          fontSize:
                            "12px",

                          ...mutedStyle,
                        }}
                      >

                        <span>

                          {notice.createdAt
                            ? `Posted: ${new Date(
                                notice.createdAt
                              ).toLocaleDateString(
                                "en-IN"
                              )}`
                            : ""}

                        </span>

                        {notice.expiryDate && (

                          <span>

                            Valid until:{" "}
                            {new Date(
                              notice.expiryDate
                            ).toLocaleDateString(
                              "en-IN"
                            )}

                          </span>

                        )}

                      </div>

                    </div>

                  ))}

                </div>
              )}

              {/* BACK */}

              <button
                type="button"
                style={{
                  ...blueButtonStyle,

                  width:
                    "auto",

                  padding:
                    "11px 18px",
                }}
                onClick={() =>
                  setShowNotices(
                    false
                  )
                }
              >
                ← Back to Dashboard
              </button>

            </div>
          )}

        </section>

      </main>

      {/* ======================================
          FOOTER
      ====================================== */}

      <footer
        className="bus-footer"
        style={{
          background:
            darkMode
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