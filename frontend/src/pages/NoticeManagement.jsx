import { useEffect, useState } from "react";

const API_URL =
  "http://localhost:5000/api/notices";

function NoticeManagement() {

  // ==========================================
  // STATES
  // ==========================================

  const [notices, setNotices] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [editingNotice, setEditingNotice] =
    useState(null);

  const [form, setForm] =
    useState({
      title: "",
      message: "",
      type: "General",
      audience: "All Students",
      expiryDate: "",
      status: "Published"
    });


  // ==========================================
  // LOAD NOTICES
  // ==========================================

  const loadNotices = async () => {

    try {

      setLoading(true);

      const token =
        localStorage.getItem("token");

      if (!token) {

        alert("Please login as admin");

        window.location.href =
          "/admin-login";

        return;
      }


      const response =
        await fetch(API_URL, {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        });


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to load notices"
        );
      }


      setNotices(data);

    } catch (error) {

      console.error(
        "Notice loading error:",
        error
      );

      alert(error.message);

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // USE EFFECT
  // ==========================================

  useEffect(() => {

    loadNotices();

  }, []);


  // ==========================================
  // HANDLE FORM CHANGE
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
      title: "",
      message: "",
      type: "General",
      audience: "All Students",
      expiryDate: "",
      status: "Published"
    });

    setEditingNotice(null);

  };


  // ==========================================
  // ADD NOTICE
  // ==========================================

  const handleAddNotice =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          localStorage.getItem(
            "token"
          );


        const response =
          await fetch(API_URL, {

            method: "POST",

            headers: {

              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`

            },

            body:
              JSON.stringify({

                title:
                  form.title,

                message:
                  form.message,

                type:
                  form.type,

                audience:
                  form.audience,

                expiryDate:
                  form.expiryDate
                    ? form.expiryDate
                    : null,

                status:
                  form.status

              })

          });


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to create notice"
          );
        }


        alert(
          "Notice created successfully!"
        );


        resetForm();

        setShowForm(false);

        loadNotices();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // START EDIT
  // ==========================================

  const startEdit = (notice) => {

    setEditingNotice(notice);

    setShowForm(true);


    setForm({

      title:
        notice.title || "",

      message:
        notice.message || "",

      type:
        notice.type || "General",

      audience:
        notice.audience ||
        "All Students",

      expiryDate:
        notice.expiryDate
          ? notice.expiryDate
              .split("T")[0]
          : "",

      status:
        notice.status ||
        "Published"

    });


    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };


  // ==========================================
  // UPDATE NOTICE
  // ==========================================

  const handleUpdateNotice =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          localStorage.getItem(
            "token"
          );


        const response =
          await fetch(
            `${API_URL}/${editingNotice._id}`,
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

                  title:
                    form.title,

                  message:
                    form.message,

                  type:
                    form.type,

                  audience:
                    form.audience,

                  expiryDate:
                    form.expiryDate
                      ? form.expiryDate
                      : null,

                  status:
                    form.status

                })

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to update notice"
          );
        }


        alert(
          "Notice updated successfully!"
        );


        resetForm();

        setShowForm(false);

        loadNotices();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // DELETE NOTICE
  // ==========================================

  const deleteNotice =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this notice?"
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
            "Unable to delete notice"
          );
        }


        alert(
          "Notice deleted successfully!"
        );


        loadNotices();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // SEARCH
  // ==========================================

  const filteredNotices =
    notices.filter((notice) => {

      const text =
        search
          .toLowerCase()
          .trim();


      if (!text) {
        return true;
      }


      return (

        (
          notice.title ||
          ""
        )
          .toLowerCase()
          .includes(text)

        ||

        (
          notice.message ||
          ""
        )
          .toLowerCase()
          .includes(text)

        ||

        (
          notice.type ||
          ""
        )
          .toLowerCase()
          .includes(text)

        ||

        (
          notice.audience ||
          ""
        )
          .toLowerCase()
          .includes(text)

      );

    });


  // ==========================================
  // STATUS STYLE
  // ==========================================

  const getStatusStyle = (status) => {

    if (status === "Published") {

      return {
        display: "inline-block",
        padding: "6px 10px",
        borderRadius: "20px",
        background: "#dcfce7",
        color: "#166534",
        fontSize: "12px",
        fontWeight: "700"
      };

    }


    return {

      display: "inline-block",
      padding: "6px 10px",
      borderRadius: "20px",
      background: "#fef3c7",
      color: "#92400e",
      fontSize: "12px",
      fontWeight: "700"

    };

  };


  // ==========================================
  // PAGE
  // ==========================================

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
            NOTICE MANAGEMENT
          </div>


          <h1>

            Manage your
            <br />

            <strong>
              notices.
            </strong>

          </h1>


          <p>
            Create, edit, publish and
            manage important notices
            for students.
          </p>

        </div>


        <div className="fleet-stat">

          <span>
            TOTAL NOTICES
          </span>


          <strong>
            {notices.length}
          </strong>


          <small>
            notices created
          </small>

        </div>

      </section>


      {/* ======================================
          CONTENT
      ====================================== */}

      <main className="bus-content">


        {/* ======================================
            ADD / EDIT FORM
        ====================================== */}

        <section className="bus-form-card">

          <div className="content-heading">

            <div>

              <span>
                NOTICE OPERATIONS
              </span>


              <h2>

                {editingNotice
                  ? "Edit Notice"
                  : "Add Notice"}

              </h2>

            </div>


            <button
              className="bus-submit"
              type="button"
              onClick={() => {

                if (showForm) {
                  resetForm();
                }

                setShowForm(
                  !showForm
                );

              }}
            >

              {showForm
                ? "Close"
                : "+ Add Notice"}

            </button>

          </div>


          {/* FORM */}

          {showForm && (

            <form
              className="bus-form"
              onSubmit={
                editingNotice
                  ? handleUpdateNotice
                  : handleAddNotice
              }
            >


              {/* TITLE */}

              <div className="input-box">

                <label>
                  NOTICE TITLE
                </label>


                <input
                  type="text"
                  name="title"
                  value={
                    form.title
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: Bus Timing Update"
                  required
                />

              </div>


              {/* MESSAGE */}

              <div className="input-box">

                <label>
                  NOTICE MESSAGE
                </label>


                <textarea
                  name="message"
                  value={
                    form.message
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Enter notice message..."
                  rows="5"
                  required
                  style={{
                    width: "100%",
                    padding: "12px",
                    borderRadius: "8px",
                    border:
                      "1px solid #d1d5db",
                    resize: "vertical",
                    fontFamily:
                      "inherit",
                    boxSizing:
                      "border-box"
                  }}
                />

              </div>


              {/* TYPE */}

              <div className="input-box">

                <label>
                  NOTICE TYPE
                </label>


                <select
                  name="type"
                  value={
                    form.type
                  }
                  onChange={
                    handleChange
                  }
                >

                  <option value="General">
                    General
                  </option>

                  <option value="Bus Update">
                    Bus Update
                  </option>

                  <option value="Route Update">
                    Route Update
                  </option>

                  <option value="Important">
                    Important
                  </option>

                </select>

              </div>


              {/* AUDIENCE */}

              <div className="input-box">

                <label>
                  AUDIENCE
                </label>


                <select
                  name="audience"
                  value={
                    form.audience
                  }
                  onChange={
                    handleChange
                  }
                >

                  <option value="All Students">
                    All Students
                  </option>

                  <option value="Computer Engineering">
                    Computer Engineering
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>


              {/* EXPIRY DATE */}

              <div className="input-box">

                <label>
                  EXPIRY DATE
                </label>


                <input
                  type="date"
                  name="expiryDate"
                  value={
                    form.expiryDate
                  }
                  onChange={
                    handleChange
                  }
                />

              </div>


              {/* STATUS */}

              <div className="input-box">

                <label>
                  STATUS
                </label>


                <select
                  name="status"
                  value={
                    form.status
                  }
                  onChange={
                    handleChange
                  }
                >

                  <option value="Published">
                    Published
                  </option>

                  <option value="Draft">
                    Draft
                  </option>

                </select>

              </div>


              {/* SUBMIT */}

              <button
                className="bus-submit"
                type="submit"
              >

                {editingNotice
                  ? "Update Notice →"
                  : "Publish Notice →"}

              </button>


              {/* CANCEL */}

              {editingNotice && (

                <button
                  type="button"
                  className="back-dashboard"
                  onClick={() => {

                    resetForm();

                    setShowForm(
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
            NOTICE LIST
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
                NOTICE DIRECTORY
              </span>


              <h2>
                All Notices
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
                "🔍 Search notice..."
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
                filteredNotices.length
              }
            </strong>

            {" "}of{" "}

            <strong>
              {notices.length}
            </strong>

            {" "}notices

          </div>


          {/* TABLE */}

          {loading ? (

            <div className="bus-empty">
              Loading notices...
            </div>

          ) : filteredNotices.length ===
            0 ? (

            <div className="bus-empty">
              No notices found.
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
                      TITLE
                    </th>

                    <th>
                      MESSAGE
                    </th>

                    <th>
                      TYPE
                    </th>

                    <th>
                      AUDIENCE
                    </th>

                    <th>
                      EXPIRY
                    </th>

                    <th>
                      STATUS
                    </th>

                    <th>
                      ACTION
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredNotices.map(
                    (
                      notice,
                      index
                    ) => (

                      <tr
                        key={
                          notice._id
                        }
                      >

                        {/* NUMBER */}

                        <td>
                          {index + 1}
                        </td>


                        {/* TITLE */}

                        <td>

                          <strong>
                            {
                              notice.title
                            }
                          </strong>

                        </td>


                        {/* MESSAGE */}

                        <td
                          style={{
                            maxWidth:
                              "300px",
                            whiteSpace:
                              "normal",
                            lineHeight:
                              "1.5"
                          }}
                        >
                          {
                            notice.message
                          }
                        </td>


                        {/* TYPE */}

                        <td>
                          {
                            notice.type
                          }
                        </td>


                        {/* AUDIENCE */}

                        <td>
                          {
                            notice.audience
                          }
                        </td>


                        {/* EXPIRY */}

                        <td>

                          {notice.expiryDate
                            ? new Date(
                                notice.expiryDate
                              ).toLocaleDateString()
                            : "No expiry"}

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            style={
                              getStatusStyle(
                                notice.status
                              )
                            }
                          >
                            {
                              notice.status
                            }
                          </span>

                        </td>


                        {/* ACTION */}

                        <td>

                          <div
                            style={{
                              display:
                                "flex",
                              gap:
                                "8px",
                              flexWrap:
                                "wrap"
                            }}
                          >

                            <button
                              type="button"
                              onClick={() =>
                                startEdit(
                                  notice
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
                                deleteNotice(
                                  notice._id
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

export default NoticeManagement;