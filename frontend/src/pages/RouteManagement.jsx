import { useEffect, useState } from "react";

const API_URL =
  "http://localhost:5000/api/routes";


function RouteManagement() {

  const [routes, setRoutes] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [showForm, setShowForm] =
    useState(false);

  const [editingRoute, setEditingRoute] =
    useState(null);


  const [form, setForm] =
    useState({
      name: "",
      source: "",
      destination: "",
      stops: "",
      distanceKm: "",
      estimatedMinutes: "",
      fee: ""
    });


  // ==========================================
  // LOAD ROUTES
  // ==========================================

  const loadRoutes = async () => {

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
          "Unable to load routes"
        );

      }


      setRoutes(data);

    } catch (error) {

      console.error(error);

      alert(error.message);

    } finally {

      setLoading(false);

    }
  };


  useEffect(() => {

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
      name: "",
      source: "",
      destination: "",
      stops: "",
      distanceKm: "",
      estimatedMinutes: "",
      fee: ""
    });

    setEditingRoute(null);

  };


  // ==========================================
  // ADD ROUTE
  // ==========================================

  const handleAddRoute =
    async (e) => {

      e.preventDefault();


      try {

        const token =
          localStorage.getItem(
            "token"
          );


        const stopsArray =
          form.stops
            .split(",")
            .map(
              stop =>
                stop.trim()
            )
            .filter(
              stop =>
                stop !== ""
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

                  name:
                    form.name,

                  source:
                    form.source,

                  destination:
                    form.destination,

                  stops:
                    stopsArray,

                  distanceKm:
                    Number(
                      form.distanceKm
                    ) || 0,

                  estimatedMinutes:
                    Number(
                      form.estimatedMinutes
                    ) || 0,

                  fee:
                    Number(
                      form.fee
                    )

                })

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to add route"
          );

        }


        alert(
          "Route added successfully!"
        );


        resetForm();

        setShowForm(false);

        loadRoutes();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // START EDIT
  // ==========================================

  const startEdit = (route) => {

    setEditingRoute(route);

    setShowForm(true);


    setForm({

      name:
        route.name || "",

      source:
        route.source || "",

      destination:
        route.destination || "",

      stops:
        Array.isArray(route.stops)
          ? route.stops.join(", ")
          : "",

      distanceKm:
        route.distanceKm ?? "",

      estimatedMinutes:
        route.estimatedMinutes ?? "",

      fee:
        route.fee ?? ""

    });


    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

  };


  // ==========================================
  // UPDATE ROUTE
  // ==========================================

  const handleUpdateRoute =
    async (e) => {

      e.preventDefault();


      try {

        const token =
          localStorage.getItem(
            "token"
          );


        const stopsArray =
          form.stops
            .split(",")
            .map(
              stop =>
                stop.trim()
            )
            .filter(
              stop =>
                stop !== ""
            );


        const response =
          await fetch(
            `${API_URL}/${editingRoute._id}`,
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

                  source:
                    form.source,

                  destination:
                    form.destination,

                  stops:
                    stopsArray,

                  distanceKm:
                    Number(
                      form.distanceKm
                    ) || 0,

                  estimatedMinutes:
                    Number(
                      form.estimatedMinutes
                    ) || 0,

                  fee:
                    Number(
                      form.fee
                    )

                })

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to update route"
          );

        }


        alert(
          "Route updated successfully!"
        );


        resetForm();

        setShowForm(false);

        loadRoutes();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // DELETE ROUTE
  // ==========================================

  const deleteRoute =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this route?"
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
            "Unable to delete route"
          );

        }


        alert(
          "Route deleted successfully!"
        );


        loadRoutes();

      } catch (error) {

        console.error(error);

        alert(error.message);

      }

    };


  // ==========================================
  // SEARCH
  // ==========================================

  const filteredRoutes =
    routes.filter(
      (route) => {

        const text =
          search
            .toLowerCase()
            .trim();


        if (!text) {
          return true;
        }


        const name =
          (
            route.name || ""
          ).toLowerCase();


        const source =
          (
            route.source || ""
          ).toLowerCase();


        const destination =
          (
            route.destination || ""
          ).toLowerCase();


        return (

          name.includes(text) ||

          source.includes(text) ||

          destination.includes(text)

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
            ROUTE MANAGEMENT
          </div>


          <h1>

            Manage your
            <br />

            <strong>
              transport routes.
            </strong>

          </h1>


          <p>
            Add any route manually
            and manage its transportation fee.
          </p>

        </div>


        <div className="fleet-stat">

          <span>
            TOTAL ROUTES
          </span>


          <strong>
            {routes.length}
          </strong>


          <small>
            routes available
          </small>

        </div>

      </section>


      {/* ======================================
          MAIN
      ====================================== */}

      <main className="bus-content">


        {/* ======================================
            ADD / EDIT FORM
        ====================================== */}

        <section className="bus-form-card">

          <div className="content-heading">

            <div>

              <span>
                ROUTE OPERATIONS
              </span>


              <h2>

                {editingRoute
                  ? "Edit Route"
                  : "Add Route"}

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
                : "+ Add Route"}

            </button>

          </div>


          {showForm && (

            <form
              className="bus-form"
              onSubmit={
                editingRoute
                  ? handleUpdateRoute
                  : handleAddRoute
              }
            >


              {/* ROUTE NAME */}

              <div className="input-box">

                <label>
                  ROUTE NAME
                </label>


                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: Pune - Mumbai"
                  required
                />

              </div>


              {/* SOURCE */}

              <div className="input-box">

                <label>
                  STARTING POINT
                </label>


                <input
                  type="text"
                  name="source"
                  value={
                    form.source
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Enter starting point"
                  required
                />

              </div>


              {/* DESTINATION */}

              <div className="input-box">

                <label>
                  DESTINATION
                </label>


                <input
                  type="text"
                  name="destination"
                  value={
                    form.destination
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Enter destination"
                  required
                />

              </div>


              {/* STOPS */}

              <div className="input-box">

                <label>
                  STOPS
                </label>


                <input
                  type="text"
                  name="stops"
                  value={
                    form.stops
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: Lonavala, Panvel, Thane"
                />


                <small>
                  Separate multiple stops
                  using commas.
                </small>

              </div>


              {/* DISTANCE */}

              <div className="input-box">

                <label>
                  DISTANCE (KM)
                </label>


                <input
                  type="number"
                  name="distanceKm"
                  value={
                    form.distanceKm
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: 150"
                  min="0"
                />

              </div>


              {/* TIME */}

              <div className="input-box">

                <label>
                  ESTIMATED TIME (MINUTES)
                </label>


                <input
                  type="number"
                  name="estimatedMinutes"
                  value={
                    form.estimatedMinutes
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: 180"
                  min="0"
                />

              </div>


              {/* FEE */}

              <div className="input-box">

                <label>
                  ROUTE FEE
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


              {/* SUBMIT */}

              <button
                className="bus-submit"
                type="submit"
              >

                {editingRoute
                  ? "Update Route →"
                  : "Add Route →"}

              </button>


              {/* CANCEL */}

              {editingRoute && (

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
            ROUTE LIST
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
                ROUTE DIRECTORY
              </span>


              <h2>
                All Routes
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
                "🔍 Search route..."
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
                filteredRoutes.length
              }
            </strong>

            {" "}of{" "}

            <strong>
              {routes.length}
            </strong>

            {" "}routes

          </div>


          {/* LOADING */}

          {loading ? (

            <div className="bus-empty">
              Loading routes...
            </div>

          ) : filteredRoutes.length ===
            0 ? (

            <div className="bus-empty">

              No routes found.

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
                      ROUTE
                    </th>

                    <th>
                      FROM
                    </th>

                    <th>
                      TO
                    </th>

                    <th>
                      STOPS
                    </th>

                    <th>
                      DISTANCE
                    </th>

                    <th>
                      TIME
                    </th>

                    <th>
                      FEE
                    </th>

                    <th>
                      ACTION
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {filteredRoutes.map(
                    (
                      route,
                      index
                    ) => (

                      <tr
                        key={
                          route._id
                        }
                      >

                        <td>
                          {index + 1}
                        </td>


                        <td>

                          <strong>
                            {
                              route.name
                            }
                          </strong>

                        </td>


                        <td>
                          {
                            route.source
                          }
                        </td>


                        <td>
                          {
                            route.destination
                          }
                        </td>


                        <td>

                          {route.stops &&
                          route.stops.length > 0
                            ? route.stops.join(
                                ", "
                              )
                            : "No stops"}

                        </td>


                        <td>

                          {
                            route.distanceKm ||
                            0
                          }{" "}
                          km

                        </td>


                        <td>

                          {
                            route.estimatedMinutes ||
                            0
                          }{" "}
                          min

                        </td>


                        <td>

                          <strong>

                            ₹
                            {
                              Number(
                                route.fee ||
                                0
                              )
                            }

                          </strong>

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
                                  route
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
                                deleteRoute(
                                  route._id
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


export default RouteManagement;