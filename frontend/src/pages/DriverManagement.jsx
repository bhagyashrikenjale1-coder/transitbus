import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/drivers";

function DriverManagement() {
  // ======================================================
  // STATE
  // ======================================================

  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    route: "",
    licenseNumber: "",
    experienceYears: "",
    status: "available",
  });

  // ======================================================
  // LOAD DRIVERS
  // ======================================================

  const loadDrivers = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login as admin");
        window.location.href = "/admin-login";
        return;
      }

      const response = await fetch(API_URL, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      console.log("DRIVERS RESPONSE:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to load drivers"
        );
      }

      setDrivers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("LOAD DRIVERS ERROR:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // INITIAL LOAD
  // ======================================================

  useEffect(() => {
    loadDrivers();
  }, []);

  // ======================================================
  // HANDLE INPUT CHANGE
  // ======================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // ======================================================
  // RESET FORM
  // ======================================================

  const resetForm = () => {
    setForm({
      name: "",
      phone: "",
      route: "",
      licenseNumber: "",
      experienceYears: "",
      status: "available",
    });

    setEditingDriver(null);
  };

  // ======================================================
  // ADD DRIVER
  // ======================================================

  const handleAddDriver = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login as admin");
        return;
      }

      const response = await fetch(API_URL, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          name: form.name.trim(),

          phone: form.phone.trim(),

          route: form.route.trim(),

          licenseNumber:
            form.licenseNumber.trim(),

          experienceYears:
            Number(form.experienceYears) || 0,

          status: form.status,
        }),
      });

      const data = await response.json();

      console.log("ADD DRIVER RESPONSE:", data);

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to add driver"
        );
      }

      alert("Driver added successfully!");

      resetForm();
      setShowForm(false);

      await loadDrivers();
    } catch (error) {
      console.error("ADD DRIVER ERROR:", error);
      alert(error.message);
    }
  };

  // ======================================================
  // START EDIT
  // ======================================================

  const startEdit = (driver) => {
    setEditingDriver(driver);

    setForm({
      name: driver.name || "",

      phone: driver.phone || "",

      route: driver.route || "",

      licenseNumber:
        driver.licenseNumber || "",

      experienceYears:
        driver.experienceYears ?? "",

      status:
        driver.status || "available",
    });

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ======================================================
  // UPDATE DRIVER
  // ======================================================

  const handleUpdateDriver = async (e) => {
    e.preventDefault();

    if (!editingDriver?._id) {
      alert("Driver ID not found");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login as admin");
        return;
      }

      const response = await fetch(
        `${API_URL}/${editingDriver._id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            name: form.name.trim(),

            phone: form.phone.trim(),

            route: form.route.trim(),

            licenseNumber:
              form.licenseNumber.trim(),

            experienceYears:
              Number(form.experienceYears) || 0,

            status: form.status,
          }),
        }
      );

      const data = await response.json();

      console.log(
        "UPDATE DRIVER RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update driver"
        );
      }

      alert("Driver updated successfully!");

      resetForm();
      setShowForm(false);

      await loadDrivers();
    } catch (error) {
      console.error(
        "UPDATE DRIVER ERROR:",
        error
      );

      alert(error.message);
    }
  };

  // ======================================================
  // DELETE DRIVER
  // ======================================================

  const deleteDriver = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this driver?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login as admin");
        return;
      }

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      console.log(
        "DELETE DRIVER RESPONSE:",
        data
      );

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete driver"
        );
      }

      alert("Driver deleted successfully!");

      await loadDrivers();
    } catch (error) {
      console.error(
        "DELETE DRIVER ERROR:",
        error
      );

      alert(error.message);
    }
  };

  // ======================================================
  // SEARCH
  // ======================================================

  const filteredDrivers = drivers.filter(
    (driver) => {
      const text = search
        .toLowerCase()
        .trim();

      if (!text) {
        return true;
      }

      return (
        (driver.name || "")
          .toLowerCase()
          .includes(text) ||

        (driver.phone || "")
          .toLowerCase()
          .includes(text) ||

        (driver.route || "")
          .toLowerCase()
          .includes(text) ||

        (driver.licenseNumber || "")
          .toLowerCase()
          .includes(text) ||

        (driver.status || "")
          .toLowerCase()
          .includes(text)
      );
    }
  );

  // ======================================================
  // STATUS DISPLAY
  // ======================================================

  const getStatusText = (status) => {
    if (status === "available") {
      return "Available";
    }

    if (status === "assigned") {
      return "Assigned";
    }

    if (status === "off-duty") {
      return "Off-duty";
    }

    return "Available";
  };

  // ======================================================
  // UI
  // ======================================================

  return (
    <div className="bus-page">

      {/* ==================================================
          HEADER
      ================================================== */}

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
          type="button"
          onClick={() =>
            (window.location.href =
              "/admin-dashboard")
          }
        >
          ← Dashboard
        </button>

      </header>

      {/* ==================================================
          HERO
      ================================================== */}

      <section className="bus-hero">

        <div>

          <div className="hero-label">
            DRIVER MANAGEMENT
          </div>

          <h1>
            Manage your
            <br />

            <strong>
              driver network.
            </strong>
          </h1>

          <p>
            Add, edit, search and
            manage all TransitBus drivers.
          </p>

        </div>

        <div className="fleet-stat">

          <span>
            TOTAL DRIVERS
          </span>

          <strong>
            {drivers.length}
          </strong>

          <small>
            drivers registered
          </small>

        </div>

      </section>

      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <main className="bus-content">

        {/* ==================================================
            ADD / EDIT DRIVER
        ================================================== */}

        <section className="bus-form-card">

          <div className="content-heading">

            <div>

              <span>
                DRIVER OPERATIONS
              </span>

              <h2>
                {editingDriver
                  ? "Edit Driver"
                  : "Add Driver"}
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
                : "+ Add Driver"}
            </button>

          </div>

          {/* ==================================================
              FORM
          ================================================== */}

          {showForm && (

            <form
              className="bus-form"
              onSubmit={
                editingDriver
                  ? handleUpdateDriver
                  : handleAddDriver
              }
            >

              {/* ==============================================
                  DRIVER NAME
              ============================================== */}

              <div className="input-box">

                <label>
                  DRIVER NAME
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter driver name"
                  required
                />

              </div>

              {/* ==============================================
                  PHONE
              ============================================== */}

              <div className="input-box">

                <label>
                  PHONE NUMBER
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                />

              </div>

              {/* ==============================================
                  ROUTE
              ============================================== */}

              <div className="input-box">

                <label>
                  ASSIGNED ROUTE
                </label>

                <input
                  type="text"
                  name="route"
                  value={form.route}
                  onChange={handleChange}
                  placeholder="Example: COEP-SASTEWADI"
                  required
                />

                <small
                  style={{
                    display: "block",
                    marginTop: "6px",
                    color: "#6b7280",
                  }}
                >
                  Student with the same route
                  will see this driver.
                </small>

              </div>

              {/* ==============================================
                  LICENSE
              ============================================== */}

              <div className="input-box">

                <label>
                  LICENSE NUMBER
                </label>

                <input
                  type="text"
                  name="licenseNumber"
                  value={
                    form.licenseNumber
                  }
                  onChange={handleChange}
                  placeholder="Example: MH-11-7777"
                  required
                />

              </div>

              {/* ==============================================
                  EXPERIENCE
              ============================================== */}

              <div className="input-box">

                <label>
                  EXPERIENCE (YEARS)
                </label>

                <input
                  type="number"
                  name="experienceYears"
                  value={
                    form.experienceYears
                  }
                  onChange={handleChange}
                  placeholder="Example: 5"
                  min="0"
                  required
                />

              </div>

              {/* ==============================================
                  STATUS
              ============================================== */}

              <div className="input-box">

                <label>
                  DRIVER STATUS
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >

                  <option value="available">
                    Available
                  </option>

                  <option value="assigned">
                    Assigned
                  </option>

                  <option value="off-duty">
                    Off-duty
                  </option>

                </select>

              </div>

              {/* ==============================================
                  SUBMIT
              ============================================== */}

              <button
                className="bus-submit"
                type="submit"
              >
                {editingDriver
                  ? "Update Driver →"
                  : "Add Driver →"}
              </button>

              {/* ==============================================
                  CANCEL
              ============================================== */}

              {editingDriver && (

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

        {/* ==================================================
            DRIVER LIST
        ================================================== */}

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
                "wrap",
            }}
          >

            <div>

              <span>
                DRIVER DIRECTORY
              </span>

              <h2>
                All Drivers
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
              placeholder="🔍 Search driver..."
              style={{
                width: "260px",
                padding:
                  "12px 16px",
                borderRadius:
                  "8px",
                border:
                  "1px solid #ddd",
                fontSize:
                  "14px",
              }}
            />

          </div>

          {/* ==================================================
              COUNT
          ================================================== */}

          <div
            style={{
              marginBottom:
                "20px",
            }}
          >

            Showing{" "}

            <strong>
              {filteredDrivers.length}
            </strong>

            {" "}of{" "}

            <strong>
              {drivers.length}
            </strong>

            {" "}drivers

          </div>

          {/* ==================================================
              TABLE
          ================================================== */}

          {loading ? (

            <div className="bus-empty">
              Loading drivers...
            </div>

          ) : filteredDrivers.length === 0 ? (

            <div className="bus-empty">
              No drivers found.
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
                      DRIVER NAME
                    </th>

                    <th>
                      PHONE
                    </th>

                    <th>
                      ROUTE
                    </th>

                    <th>
                      LICENSE
                    </th>

                    <th>
                      EXPERIENCE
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

                  {filteredDrivers.map(
                    (
                      driver,
                      index
                    ) => (

                      <tr
                        key={
                          driver._id
                        }
                      >

                        {/* NUMBER */}

                        <td>
                          {index + 1}
                        </td>

                        {/* NAME */}

                        <td>

                          <strong>
                            {
                              driver.name
                            }
                          </strong>

                        </td>

                        {/* PHONE */}

                        <td>
                          {
                            driver.phone
                          }
                        </td>

                        {/* ROUTE */}

                        <td>

                          {driver.route ? (

                            <strong>
                              {
                                driver.route
                              }
                            </strong>

                          ) : (

                            <span
                              style={{
                                color:
                                  "#dc2626",
                              }}
                            >
                              Not assigned
                            </span>

                          )}

                        </td>

                        {/* LICENSE */}

                        <td>
                          {
                            driver.licenseNumber
                          }
                        </td>

                        {/* EXPERIENCE */}

                        <td>
                          {
                            driver.experienceYears ||
                            0
                          }{" "}
                          years
                        </td>

                        {/* STATUS */}

                        <td>

                          <span
                            className={
                              driver.status ===
                              "available"
                                ? "active-status"
                                : ""
                            }
                          >
                            {
                              getStatusText(
                                driver.status
                              )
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
                                "wrap",
                            }}
                          >

                            {/* EDIT */}

                            <button
                              type="button"
                              onClick={() =>
                                startEdit(
                                  driver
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
                                  "white",
                              }}
                            >
                              Edit
                            </button>

                            {/* DELETE */}

                            <button
                              type="button"
                              onClick={() =>
                                deleteDriver(
                                  driver._id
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
                                  "white",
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

      {/* ==================================================
          FOOTER
      ================================================== */}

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

export default DriverManagement;