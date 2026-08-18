import { useEffect, useState } from "react";

const STUDENT_API_URL =
  "http://localhost:5000/api/auth/students";

const ROUTE_API_URL =
  "http://localhost:5000/api/routes";

function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    branch: "Computer Engineering",
    route: "",
    fee: ""
  });

  // ======================================================
  // LOAD STUDENTS
  // ======================================================

  const loadStudents = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login as admin");
        window.location.href = "/admin-login";
        return;
      }

      const response = await fetch(STUDENT_API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          "Server returned an invalid response while loading students."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load students"
        );
      }

      setStudents(data);
    } catch (error) {
      console.error("Load Students Error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // LOAD ROUTES
  // ======================================================

  const loadRoutes = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        return;
      }

      const response = await fetch(ROUTE_API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          "Server returned an invalid response while loading routes."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load routes"
        );
      }

      setRoutes(data);
    } catch (error) {
      console.error("Load Routes Error:", error);
      alert(error.message);
    }
  };

  // ======================================================
  // INITIAL LOAD
  // ======================================================

  useEffect(() => {
    loadStudents();
    loadRoutes();
  }, []);

  // ======================================================
  // HANDLE INPUT
  // ======================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // ======================================================
  // ROUTE CHANGE
  // ======================================================

  const handleRouteChange = (e) => {
    const routeId = e.target.value;

    const selectedRoute = routes.find(
      (route) => route._id === routeId
    );

    setForm((previous) => ({
      ...previous,

      route: routeId,

      fee: selectedRoute
        ? selectedRoute.fee
        : previous.fee
    }));
  };

  // ======================================================
  // RESET FORM
  // ======================================================

  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      password: "",
      branch: "Computer Engineering",
      route: "",
      fee: ""
    });

    setEditingStudent(null);
  };

  // ======================================================
  // ADD STUDENT
  // ======================================================

  const handleAddStudent = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login as admin");
        return;
      }

      const response = await fetch(
        STUDENT_API_URL,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
            branch: form.branch,
            route: form.route || null,
            fee: Number(form.fee) || 0
          })
        }
      );

      const text = await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          "Server returned an invalid response while adding student."
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to add student"
        );
      }

      alert("Student added successfully!");

      resetForm();
      setShowAddForm(false);

      await loadStudents();
    } catch (error) {
      console.error("Add Student Error:", error);
      alert(error.message);
    }
  };

  // ======================================================
  // START EDIT
  // ======================================================

  const startEdit = (student) => {
    setEditingStudent(student);

    setShowAddForm(true);

    // route can be Object OR ID
    let routeId = "";

    if (student.route) {
      if (typeof student.route === "object") {
        routeId = student.route._id || "";
      } else {
        routeId = student.route;
      }
    }

    setForm({
      name: student.name || "",

      email: student.email || "",

      password: "",

      branch:
        student.branch ||
        "Computer Engineering",

      route: routeId,

      fee:
        student.fee !== undefined &&
        student.fee !== null
          ? student.fee
          : ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // ======================================================
  // UPDATE STUDENT
  // ======================================================

  const handleUpdateStudent = async (e) => {
    e.preventDefault();

    if (!editingStudent?._id) {
      alert("Student ID not found.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login as admin");
        return;
      }

      const updateData = {
        name: form.name.trim(),
        email: form.email.trim(),
        branch: form.branch,
        route: form.route || null,
        fee: Number(form.fee) || 0
      };

      console.log(
        "UPDATING STUDENT:",
        editingStudent._id
      );

      console.log(
        "UPDATE DATA:",
        updateData
      );

      const response = await fetch(
        `${STUDENT_API_URL}/${editingStudent._id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify(updateData)
        }
      );

      const text = await response.text();

      console.log(
        "UPDATE RESPONSE:",
        text
      );

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          `Server returned an invalid response (${response.status}) while updating student.`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to update student"
        );
      }

      alert(
        "Student updated successfully!"
      );

      resetForm();
      setShowAddForm(false);

      await loadStudents();
    } catch (error) {
      console.error(
        "Update Student Error:",
        error
      );

      alert(error.message);
    }
  };

  // ======================================================
  // DELETE STUDENT
  // ======================================================

  const deleteStudent = async (id) => {
    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this student?"
      );

    if (!confirmDelete) {
      return;
    }

    try {
      const token =
        localStorage.getItem("token");

      const response = await fetch(
        `${STUDENT_API_URL}/${id}`,
        {
          method: "DELETE",

          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      const text =
        await response.text();

      let data;

      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          `Server returned an invalid response (${response.status}) while deleting student.`
        );
      }

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Delete failed"
        );
      }

      alert(
        "Student deleted successfully!"
      );

      await loadStudents();
    } catch (error) {
      console.error(
        "Delete Student Error:",
        error
      );

      alert(error.message);
    }
  };

  // ======================================================
  // GET ROUTE NAME
  // ======================================================

  const getRouteName = (student) => {
    if (!student.route) {
      return "Not Assigned";
    }

    if (
      typeof student.route ===
      "object"
    ) {
      return (
        student.route.name ||
        "Assigned"
      );
    }

    const foundRoute =
      routes.find(
        (route) =>
          route._id ===
          student.route
      );

    return (
      foundRoute?.name ||
      "Assigned"
    );
  };

  // ======================================================
  // SEARCH
  // ======================================================

  const filteredStudents =
    students.filter((student) => {
      const text =
        search
          .toLowerCase()
          .trim();

      if (!text) {
        return true;
      }

      const name =
        (
          student.name || ""
        ).toLowerCase();

      const email =
        (
          student.email || ""
        ).toLowerCase();

      const branch =
        (
          student.branch || ""
        ).toLowerCase();

      const routeName =
        getRouteName(student)
          .toLowerCase();

      return (
        name.includes(text) ||
        email.includes(text) ||
        branch.includes(text) ||
        routeName.includes(text)
      );
    });

  // ======================================================
  // UI
  // ======================================================

  return (
    <div className="bus-page">

      {/* HEADER */}

      <header className="bus-nav">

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
          onClick={() =>
            (window.location.href =
              "/admin-dashboard")
          }
        >
          ← Dashboard
        </button>

      </header>

      {/* HERO */}

      <section className="bus-hero">

        <div>

          <div className="hero-label">
            STUDENT MANAGEMENT
          </div>

          <h1>
            Manage your
            <br />

            <strong>
              student network.
            </strong>
          </h1>

          <p>
            Add, edit, search and
            manage students.
          </p>

        </div>

        <div className="fleet-stat">

          <span>
            TOTAL STUDENTS
          </span>

          <strong>
            {students.length}
          </strong>

          <small>
            registered students
          </small>

        </div>

      </section>

      {/* MAIN */}

      <main className="bus-content">

        {/* FORM */}

        <section className="bus-form-card">

          <div className="content-heading">

            <div>

              <span>
                STUDENT OPERATIONS
              </span>

              <h2>
                {editingStudent
                  ? "Edit Student"
                  : "Add Student"}
              </h2>

            </div>

            <button
              className="bus-submit"
              type="button"
              onClick={() => {

                if (showAddForm) {
                  resetForm();
                }

                setShowAddForm(
                  !showAddForm
                );

              }}
            >
              {showAddForm
                ? "Close"
                : "+ Add Student"}
            </button>

          </div>

          {showAddForm && (

            <form
              className="bus-form"
              onSubmit={
                editingStudent
                  ? handleUpdateStudent
                  : handleAddStudent
              }
            >

              {/* NAME */}

              <div className="input-box">

                <label>
                  STUDENT NAME
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={
                    handleChange
                  }
                  placeholder="Enter student name"
                  required
                />

              </div>

              {/* EMAIL */}

              <div className="input-box">

                <label>
                  EMAIL
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={
                    handleChange
                  }
                  placeholder="student@gmail.com"
                  required
                />

              </div>

              {/* PASSWORD */}

              {!editingStudent && (

                <div className="input-box">

                  <label>
                    PASSWORD
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={
                      form.password
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Enter password"
                    required
                  />

                </div>

              )}

              {/* BRANCH */}

              <div className="input-box">

                <label>
                  BRANCH
                </label>

                <select
                  name="branch"
                  value={
                    form.branch
                  }
                  onChange={
                    handleChange
                  }
                >

                  <option value="Computer Engineering">
                    Computer Engineering
                  </option>

                  <option value="Information Technology">
                    Information Technology
                  </option>

                  <option value="Electronics Engineering">
                    Electronics Engineering
                  </option>

                  <option value="Mechanical Engineering">
                    Mechanical Engineering
                  </option>

                  <option value="Civil Engineering">
                    Civil Engineering
                  </option>

                </select>

              </div>

              {/* ROUTE */}

              <div className="input-box">

                <label>
                  STUDENT ROUTE
                </label>

                <select
                  name="route"
                  value={form.route}
                  onChange={
                    handleRouteChange
                  }
                  required
                >

                  <option value="">
                    -- Select Route --
                  </option>

                  {routes.map(
                    (route) => (

                      <option
                        key={
                          route._id
                        }
                        value={
                          route._id
                        }
                      >
                        {route.name}
                        {" | "}
                        ₹{route.fee}
                      </option>

                    )
                  )}

                </select>

                <small>
                  Select the route from
                  the database.
                </small>

              </div>

              {/* FEE */}

              <div className="input-box">

                <label>
                  TRANSPORT FEE
                </label>

                <input
                  type="number"
                  name="fee"
                  value={form.fee}
                  onChange={
                    handleChange
                  }
                  placeholder="Example: 1300"
                  min="0"
                  required
                />

                <small>
                  Route fee is filled
                  automatically. You can
                  change it if required.
                </small>

              </div>

              {/* SUBMIT */}

              <button
                className="bus-submit"
                type="submit"
              >

                {editingStudent
                  ? "Update Student →"
                  : "Add Student →"}

              </button>

              {editingStudent && (

                <button
                  type="button"
                  className="back-dashboard"
                  onClick={() => {

                    resetForm();

                    setShowAddForm(
                      false
                    );

                  }}
                >
                  Cancel
                </button>

              )}

            </form>

          )}

        </section>

        {/* STUDENT LIST */}

        <section className="bus-list-card">

          <div
            className="content-heading"
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              gap: "20px",
              flexWrap:
                "wrap"
            }}
          >

            <div>

              <span>
                STUDENT DIRECTORY
              </span>

              <h2>
                All Students
              </h2>

            </div>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder="🔍 Search student..."
              style={{
                width: "260px",
                padding:
                  "12px 16px",
                borderRadius:
                  "8px",
                border:
                  "1px solid #ddd",
                fontSize:
                  "14px"
              }}
            />

          </div>

          <div
            style={{
              marginBottom:
                "20px"
            }}
          >

            Showing{" "}

            <strong>
              {
                filteredStudents.length
              }
            </strong>

            {" "}of{" "}

            <strong>
              {students.length}
            </strong>

            {" "}students

          </div>

          {loading ? (

            <div className="bus-empty">
              Loading students...
            </div>

          ) : filteredStudents.length ===
            0 ? (

            <div className="bus-empty">
              No students found.
            </div>

          ) : (

            <div className="bus-table-wrapper">

              <table className="bus-table">

                <thead>

                  <tr>

                    <th>#</th>

                    <th>
                      STUDENT
                    </th>

                    <th>
                      EMAIL
                    </th>

                    <th>
                      BRANCH
                    </th>

                    <th>
                      ROUTE
                    </th>

                    <th>
                      FEE
                    </th>

                    <th>
                      REGISTERED DATE
                    </th>

                    <th>
                      ACTION
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {filteredStudents.map(
                    (
                      student,
                      index
                    ) => (

                      <tr
                        key={
                          student._id
                        }
                      >

                        <td>
                          {index + 1}
                        </td>

                        <td>

                          <strong>
                            {
                              student.name
                            }
                          </strong>

                        </td>

                        <td>
                          {
                            student.email
                          }
                        </td>

                        <td>
                          {
                            student.branch ||
                            "-"
                          }
                        </td>

                        <td>
                          {
                            getRouteName(
                              student
                            )
                          }
                        </td>

                        <td>

                          <strong>
                            ₹
                            {
                              Number(
                                student.fee ||
                                0
                              )
                            }
                          </strong>

                        </td>

                        <td>

                          {
                            student.createdAt
                              ? new Date(
                                  student.createdAt
                                ).toLocaleDateString(
                                  "en-IN"
                                )
                              : "-"
                          }

                        </td>

                        <td>

                          <div
                            style={{
                              display:
                                "flex",
                              gap:
                                "8px"
                            }}
                          >

                            <button
                              type="button"
                              onClick={() =>
                                startEdit(
                                  student
                                )
                              }
                              style={{
                                padding:
                                  "8px 12px",
                                border:
                                  "none",
                                borderRadius:
                                  "6px",
                                cursor:
                                  "pointer",
                                background:
                                  "#2563eb",
                                color:
                                  "white"
                              }}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                deleteStudent(
                                  student._id
                                )
                              }
                              style={{
                                padding:
                                  "8px 12px",
                                border:
                                  "none",
                                borderRadius:
                                  "6px",
                                cursor:
                                  "pointer",
                                background:
                                  "#dc2626",
                                color:
                                  "white"
                              }}
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

      </main>

      {/* FOOTER */}

      <footer className="bus-footer">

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

export default StudentManagement;