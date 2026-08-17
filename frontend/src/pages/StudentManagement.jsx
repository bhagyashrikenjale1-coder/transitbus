import { useEffect, useState } from "react";

const API_URL =
  "http://localhost:5000/api/auth/students";


function StudentManagement() {

  const [students, setStudents] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [showAddForm, setShowAddForm] =
    useState(false);

  const [editingStudent, setEditingStudent] =
    useState(null);


  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
      branch: "Computer Engineering",
      route: "",
      fee: ""
    });


  // ==========================================
  // LOAD STUDENTS
  // ==========================================

  const loadStudents = async () => {

    try {

      setLoading(true);

      const token =
        localStorage.getItem("token");

      if (!token) {

        alert(
          "Please login as admin"
        );

        window.location.href =
          "/admin-login";

        return;
      }


      const response =
        await fetch(
          API_URL,
          {
            method: "GET",

            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to load students"
        );

      }


      setStudents(data);

    } catch (error) {

      console.error(error);

      alert(error.message);

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {
    loadStudents();
  }, []);


  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {

    setForm({
      ...form,

      [e.target.name]:
        e.target.value
    });

  };


  // ==========================================
  // RESET FORM
  // ==========================================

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


  // ==========================================
  // ADD STUDENT
  // ==========================================

  const handleAddStudent =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          localStorage.getItem(
            "token"
          );

        const response =
          await fetch(
            API_URL,
            {
              method: "POST",

              headers: {
                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`
              },

              body:
                JSON.stringify({
                  name: form.name,
                  email: form.email,
                  password: form.password,
                  branch: form.branch,
                  route: form.route,
                  fee: Number(form.fee)
                })
            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to add student"
          );

        }


        alert(
          "Student added successfully!"
        );


        resetForm();

        setShowAddForm(false);

        loadStudents();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }
    };


  // ==========================================
  // START EDIT
  // ==========================================

  const startEdit = (student) => {

    setEditingStudent(student);

    setShowAddForm(true);

    setForm({
      name:
        student.name || "",

      email:
        student.email || "",

      password: "",

      branch:
        student.branch ||
        "Computer Engineering",

      route:
        student.route || "",

      fee:
        student.fee ?? ""
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };


  // ==========================================
  // UPDATE STUDENT
  // ==========================================

  const handleUpdateStudent =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          localStorage.getItem(
            "token"
          );


        const response =
          await fetch(
            `${API_URL}/${editingStudent._id}`,
            {
              method: "PUT",

              headers: {

                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`

              },

              body:
                JSON.stringify({

                  name:
                    form.name,

                  email:
                    form.email,

                  branch:
                    form.branch,

                  route:
                    form.route,

                  fee:
                    Number(form.fee)

                })

            }
          );


        const data =
          await response.json();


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

        loadStudents();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }
    };


  // ==========================================
  // DELETE STUDENT
  // ==========================================

  const deleteStudent =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this student?"
        );


      if (!confirmDelete) {
        return;
      }


      try {

        const token =
          localStorage.getItem(
            "token"
          );


        const response =
          await fetch(
            `${API_URL}/${id}`,
            {
              method: "DELETE",

              headers: {
                Authorization:
                  `Bearer ${token}`
              }
            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Delete failed"
          );

        }


        alert(
          "Student deleted successfully!"
        );


        loadStudents();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }
    };


  // ==========================================
  // SEARCH
  // ==========================================

  const filteredStudents =
    students.filter(
      (student) => {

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


        const branch =
          (
            student.branch || ""
          ).toLowerCase();


        const route =
          (
            student.route || ""
          ).toLowerCase();


        return (
          name.includes(text) ||
          branch.includes(text) ||
          route.includes(text)
        );
      }
    );


  return (

    <div className="bus-page">


      {/* ======================================
          HEADER
      ====================================== */}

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
            window.location.href =
              "/admin-dashboard"
          }
        >
          ← Dashboard
        </button>

      </header>


      {/* ======================================
          HERO
      ====================================== */}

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


      {/* ======================================
          MAIN CONTENT
      ====================================== */}

      <main className="bus-content">


        {/* ======================================
            ADD / EDIT STUDENT
        ====================================== */}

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
                  placeholder=
                    "Enter student name"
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
                  placeholder=
                    "student@gmail.com"
                  required
                />

              </div>


              {/* PASSWORD ONLY ADD */}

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
                    placeholder=
                      "Enter password"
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

                  <option>
                    Computer Engineering
                  </option>

                  <option>
                    Information Technology
                  </option>

                  <option>
                    Electronics Engineering
                  </option>

                  <option>
                    Mechanical Engineering
                  </option>

                  <option>
                    Civil Engineering
                  </option>

                </select>

              </div>


              {/* ROUTE */}

              <div className="input-box">

                <label>
                  STUDENT ROUTE
                </label>


                <input
                  type="text"
                  name="route"
                  value={
                    form.route
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: Pune - Mumbai"
                  required
                />

              </div>


              {/* FEE */}

              <div className="input-box">

                <label>
                  TRANSPORT FEE
                </label>


                <input
                  type="number"
                  name="fee"
                  value={
                    form.fee
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: 2500"
                  min="0"
                  required
                />

              </div>


              {/* BUTTONS */}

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


        {/* ======================================
            STUDENT LIST
        ====================================== */}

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


            {/* SEARCH */}

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder=
                "🔍 Search student..."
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


          {/* COUNT */}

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


          {/* LOADING */}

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

                    <th>
                      #
                    </th>

                    <th>
                      STUDENT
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
                            student.branch ||
                            "-"
                          }
                        </td>


                        <td>
                          {
                            student.route ||
                            "Not Assigned"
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

                            {/* EDIT */}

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


                            {/* DELETE */}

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


      {/* ======================================
          FOOTER
      ====================================== */}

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