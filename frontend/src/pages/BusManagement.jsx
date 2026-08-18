import { useEffect, useState } from "react";

const API_URL =
  "http://localhost:5000/api/buses";

const ROUTE_API =
  "http://localhost:5000/api/routes";


function BusManagement() {

  const [buses, setBuses] =
    useState([]);

  const [routes, setRoutes] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [editingBus, setEditingBus] =
    useState(null);


  // ==========================================
  // FORM
  // ==========================================

  const [form, setForm] =
    useState({

      busNumber: "",

      registrationNumber: "",

      driverName: "",

      route: "",

      capacity: "",

      departureTime: "",

      arrivalTime: "",

      status: "Active"

    });


  // ==========================================
  // LOAD BUSES
  // ==========================================

  const loadBuses = async () => {

    try {

      setLoading(true);

      const token =
        localStorage.getItem(
          "token"
        );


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
          "Unable to load buses"
        );
      }


      setBuses(data);

    } catch (error) {

      console.error(error);

      alert(error.message);

    } finally {

      setLoading(false);

    }
  };


  // ==========================================
  // LOAD ROUTES
  // ==========================================

  const loadRoutes = async () => {

    try {

      const token =
        localStorage.getItem(
          "token"
        );


      const response =
        await fetch(
          ROUTE_API,
          {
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
          "Unable to load routes"
        );
      }


      setRoutes(data);

    } catch (error) {

      console.error(
        "Route loading error:",
        error
      );

    }
  };


  useEffect(() => {

    loadBuses();

    loadRoutes();

  }, []);


  // ==========================================
  // HANDLE CHANGE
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

      busNumber: "",

      registrationNumber: "",

      driverName: "",

      route: "",

      capacity: "",

      departureTime: "",

      arrivalTime: "",

      status: "Active"

    });

    setEditingBus(null);

  };


  // ==========================================
  // ADD BUS
  // ==========================================

  const handleAddBus =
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

                  busNumber:
                    form.busNumber,

                  registrationNumber:
                    form.registrationNumber,

                  driverName:
                    form.driverName,

                  route:
                    form.route,

                  capacity:
                    Number(
                      form.capacity
                    ),

                  departureTime:
                    form.departureTime,

                  arrivalTime:
                    form.arrivalTime,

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
            "Unable to add bus"
          );
        }


        alert(
          "Bus added successfully!"
        );


        resetForm();

        setShowForm(false);

        loadBuses();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // START EDIT
  // ==========================================

  const startEdit = (bus) => {

    setEditingBus(bus);

    setShowForm(true);


    setForm({

      busNumber:
        bus.busNumber || "",

      registrationNumber:
        bus.registrationNumber || "",

      driverName:
        bus.driverName || "",

      route:
        bus.route || "",

      capacity:
        bus.capacity ?? "",

      departureTime:
        bus.departureTime || "",

      arrivalTime:
        bus.arrivalTime || "",

      status:
        bus.status || "Active"

    });


    window.scrollTo({

      top: 0,

      behavior: "smooth"

    });

  };


  // ==========================================
  // UPDATE BUS
  // ==========================================

  const handleUpdateBus =
    async (e) => {

      e.preventDefault();


      try {

        const token =
          localStorage.getItem(
            "token"
          );


        const response =
          await fetch(
            `${API_URL}/${editingBus._id}`,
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

                  busNumber:
                    form.busNumber,

                  registrationNumber:
                    form.registrationNumber,

                  driverName:
                    form.driverName,

                  route:
                    form.route,

                  capacity:
                    Number(
                      form.capacity
                    ),

                  departureTime:
                    form.departureTime,

                  arrivalTime:
                    form.arrivalTime,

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
            "Unable to update bus"
          );
        }


        alert(
          "Bus updated successfully!"
        );


        resetForm();

        setShowForm(false);

        loadBuses();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // DELETE BUS
  // ==========================================

  const deleteBus =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this bus?"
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
            "Unable to delete bus"
          );
        }


        alert(
          "Bus deleted successfully!"
        );


        loadBuses();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // SEARCH
  // ==========================================

  const filteredBuses =
    buses.filter(
      (bus) => {

        const text =
          search
            .toLowerCase()
            .trim();


        if (!text) {

          return true;

        }


        return (

          (
            bus.busNumber ||
            ""
          )
            .toLowerCase()
            .includes(text)

          ||

          (
            bus.registrationNumber ||
            ""
          )
            .toLowerCase()
            .includes(text)

          ||

          (
            bus.driverName ||
            ""
          )
            .toLowerCase()
            .includes(text)

          ||

          (
            bus.route ||
            ""
          )
            .toLowerCase()
            .includes(text)

        );

      }
    );


  // ==========================================
  // UI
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
            BUS MANAGEMENT
          </div>


          <h1>

            Manage your
            <br />

            <strong>
              bus fleet.
            </strong>

          </h1>


          <p>
            Add, edit, search and
            manage all TransitBus vehicles.
          </p>

        </div>


        <div className="fleet-stat">

          <span>
            TOTAL BUSES
          </span>


          <strong>
            {buses.length}
          </strong>


          <small>
            buses registered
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
                BUS OPERATIONS
              </span>


              <h2>

                {editingBus
                  ? "Edit Bus"
                  : "Add Bus"}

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
                : "+ Add Bus"}

            </button>

          </div>


          {showForm && (

            <form
              className="bus-form"
              onSubmit={
                editingBus
                  ? handleUpdateBus
                  : handleAddBus
              }
            >


              {/* BUS NUMBER */}

              <div className="input-box">

                <label>
                  BUS NUMBER
                </label>


                <input
                  type="text"
                  name="busNumber"
                  value={
                    form.busNumber
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Example: BUS-101"
                  required
                />

              </div>


              {/* REGISTRATION */}

              <div className="input-box">

                <label>
                  REGISTRATION NUMBER
                </label>


                <input
                  type="text"
                  name="registrationNumber"
                  value={
                    form.registrationNumber
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Example: MH12AB1234"
                  required
                />

              </div>


              {/* DRIVER */}

              <div className="input-box">

                <label>
                  DRIVER NAME
                </label>


                <input
                  type="text"
                  name="driverName"
                  value={
                    form.driverName
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Enter driver name"
                  required
                />

              </div>


              {/* ROUTE */}

              <div className="input-box">

                <label>
                  ROUTE
                </label>


                {routes.length > 0 ? (

                  <select
                    name="route"
                    value={
                      form.route
                    }
                    onChange={
                      handleChange
                    }
                    required
                  >

                    <option value="">
                      Select Route
                    </option>


                    {routes.map(
                      (route) => (

                        <option
                          key={
                            route._id
                          }
                          value={
                            route.name
                          }
                        >

                          {
                            route.name
                          }

                        </option>

                      )
                    )}

                  </select>

                ) : (

                  <input
                    type="text"
                    name="route"
                    value={
                      form.route
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Enter route"
                    required
                  />

                )}

              </div>


              {/* CAPACITY */}

              <div className="input-box">

                <label>
                  BUS CAPACITY
                </label>


                <input
                  type="number"
                  name="capacity"
                  value={
                    form.capacity
                  }
                  onChange={
                    handleChange
                  }
                  placeholder="Example: 50"
                  min="1"
                  required
                />

              </div>


              {/* DEPARTURE TIME */}

              <div className="input-box">

                <label>
                  DEPARTURE TIME
                </label>


                <input
                  type="time"
                  name="departureTime"
                  value={
                    form.departureTime
                  }
                  onChange={
                    handleChange
                  }
                />

              </div>


              {/* ARRIVAL TIME */}

              <div className="input-box">

                <label>
                  ARRIVAL TIME
                </label>


                <input
                  type="time"
                  name="arrivalTime"
                  value={
                    form.arrivalTime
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

                  <option value="Active">
                    Active
                  </option>

                  <option value="Inactive">
                    Inactive
                  </option>

                </select>

              </div>


              {/* SUBMIT */}

              <button
                className="bus-submit"
                type="submit"
              >

                {editingBus
                  ? "Update Bus →"
                  : "Add Bus →"}

              </button>


              {editingBus && (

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
            BUS LIST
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
                BUS DIRECTORY
              </span>


              <h2>
                All Buses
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
              placeholder="🔍 Search bus..."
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
                filteredBuses.length
              }
            </strong>

            {" "}of{" "}

            <strong>
              {buses.length}
            </strong>

            {" "}buses

          </div>


          {/* TABLE */}

          {loading ? (

            <div className="bus-empty">

              Loading buses...

            </div>

          ) : filteredBuses.length === 0 ? (

            <div className="bus-empty">

              No buses found.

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
                      BUS NUMBER
                    </th>

                    <th>
                      REGISTRATION
                    </th>

                    <th>
                      DRIVER
                    </th>

                    <th>
                      ROUTE
                    </th>

                    <th>
                      CAPACITY
                    </th>

                    <th>
                      DEPARTURE
                    </th>

                    <th>
                      ARRIVAL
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

                  {filteredBuses.map(
                    (
                      bus,
                      index
                    ) => (

                      <tr
                        key={
                          bus._id
                        }
                      >

                        <td>
                          {index + 1}
                        </td>


                        <td>

                          <strong>
                            {
                              bus.busNumber
                            }
                          </strong>

                        </td>


                        <td>
                          {
                            bus.registrationNumber
                          }
                        </td>


                        <td>
                          {
                            bus.driverName
                          }
                        </td>


                        <td>
                          {
                            bus.route
                          }
                        </td>


                        <td>
                          {
                            bus.capacity
                          } seats
                        </td>


                        {/* DEPARTURE */}

                        <td>

                          {bus.departureTime
                            ? `🕐 ${bus.departureTime}`
                            : "🕐 --"}

                        </td>


                        {/* ARRIVAL */}

                        <td>

                          {bus.arrivalTime
                            ? `🕐 ${bus.arrivalTime}`
                            : "🕐 --"}

                        </td>


                        {/* STATUS */}

                        <td>

                          <span
                            className={
                              bus.status ===
                              "Active"
                                ? "active-status"
                                : ""
                            }
                          >

                            {
                              bus.status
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
                                "8px"
                            }}
                          >

                            <button
                              type="button"
                              onClick={() =>
                                startEdit(
                                  bus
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
                                deleteBus(
                                  bus._id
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


export default BusManagement;