import { useEffect, useState } from "react";

const API_URL =
  "http://localhost:5000/api/bookings";


function BookingManagement() {

  const [bookings, setBookings] =
    useState([]);

  const [students, setStudents] =
    useState([]);

  const [buses, setBuses] =
    useState([]);

  const [routes, setRoutes] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [showForm, setShowForm] =
    useState(false);

  const [editingBooking, setEditingBooking] =
    useState(null);

  const [search, setSearch] =
    useState("");


  const [form, setForm] =
    useState({
      user: "",
      bus: "",
      route: "",
      seats: "",
      status: "confirmed",
    });


  // =====================================================
  // TOKEN
  // =====================================================

  const getToken = () =>
    localStorage.getItem("token");


  // =====================================================
  // LOAD BOOKINGS
  // =====================================================

  const loadBookings = async () => {

    try {

      setLoading(true);

      const token = getToken();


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
                `Bearer ${token}`,
            },
          }
        );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to load bookings"
        );
      }


      setBookings(data);


    } catch (error) {

      console.error(error);

      alert(error.message);


    } finally {

      setLoading(false);

    }
  };


  // =====================================================
  // LOAD STUDENTS
  // =====================================================

  const loadStudents = async () => {

    try {

      const token = getToken();


      const response =
        await fetch(
          `${API_URL}/students/list`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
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

      alert(
        "Unable to load students: " +
        error.message
      );

    }
  };


  // =====================================================
  // LOAD BUSES
  // =====================================================

  const loadBuses = async () => {

    try {

      const token = getToken();


      const response =
        await fetch(
          `${API_URL}/buses/list`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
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

      alert(
        "Unable to load buses: " +
        error.message
      );

    }
  };


  // =====================================================
  // LOAD ROUTES
  // =====================================================

  const loadRoutes = async () => {

    try {

      const token = getToken();


      const response =
        await fetch(
          `${API_URL}/routes/list`,
          {
            headers: {
              Authorization:
                `Bearer ${token}`,
            },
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

      alert(
        "Unable to load routes: " +
        error.message
      );

    }
  };


  // =====================================================
  // LOAD ALL
  // =====================================================

  useEffect(() => {

    loadBookings();
    loadStudents();
    loadBuses();
    loadRoutes();

  }, []);


  // =====================================================
  // FORM CHANGE
  // =====================================================

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });

  };


  // =====================================================
  // RESET
  // =====================================================

  const resetForm = () => {

    setForm({
      user: "",
      bus: "",
      route: "",
      seats: "",
      status: "confirmed",
    });

    setEditingBooking(null);

  };


  // =====================================================
  // OPEN ADD
  // =====================================================

  const openAddForm = () => {

    resetForm();

    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };


  // =====================================================
  // CLOSE FORM
  // =====================================================

  const closeForm = () => {

    resetForm();

    setShowForm(false);

  };


  // =====================================================
  // ADD BOOKING
  // =====================================================

  const handleAddBooking =
    async (e) => {

      e.preventDefault();


      try {

        const token = getToken();


        if (!token) {

          alert(
            "Please login as admin"
          );

          return;
        }


        if (!form.user) {

          alert(
            "Please select student"
          );

          return;
        }


        if (!form.bus) {

          alert(
            "Please select bus"
          );

          return;
        }


        if (!form.route) {

          alert(
            "Please select route"
          );

          return;
        }


        const seats =
          form.seats
            .split(",")
            .map(
              (item) =>
                Number(
                  item.trim()
                )
            )
            .filter(
              (item) =>
                Number.isInteger(
                  item
                ) &&
                item > 0
            );


        if (seats.length === 0) {

          alert(
            "Enter seat numbers. Example: 1,2,3"
          );

          return;
        }


        const response =
          await fetch(
            API_URL,
            {
              method: "POST",

              headers: {

                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,

              },

              body:
                JSON.stringify({

                  user:
                    form.user,

                  bus:
                    form.bus,

                  route:
                    form.route,

                  seats:
                    seats,

                  status:
                    form.status,

                }),
            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to add booking"
          );
        }


        alert(
          "Booking added successfully!"
        );


        closeForm();

        await loadBookings();


      } catch (error) {

        console.error(
          "ADD BOOKING ERROR:",
          error
        );

        alert(error.message);

      }
    };


  // =====================================================
  // EDIT
  // =====================================================

  const startEdit =
    (booking) => {

      setEditingBooking(
        booking
      );


      setForm({

        user:
          booking.user?._id ||
          "",

        bus:
          booking.bus?._id ||
          "",

        route:
          booking.route?._id ||
          "",

        seats:
          booking.seats
            ?.join(", ") ||
          "",

        status:
          booking.status ||
          "confirmed",

      });


      setShowForm(true);


      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    };


  // =====================================================
  // UPDATE BOOKING
  // =====================================================

  const handleUpdateBooking =
    async (e) => {

      e.preventDefault();


      try {

        const token =
          getToken();


        const seats =
          form.seats
            .split(",")
            .map(
              (item) =>
                Number(
                  item.trim()
                )
            )
            .filter(
              (item) =>
                Number.isInteger(
                  item
                ) &&
                item > 0
            );


        const response =
          await fetch(
            `${API_URL}/${editingBooking._id}`,
            {
              method: "PUT",

              headers: {

                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,

              },

              body:
                JSON.stringify({

                  user:
                    form.user,

                  bus:
                    form.bus,

                  route:
                    form.route,

                  seats:
                    seats,

                  status:
                    form.status,

                }),
            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to update booking"
          );
        }


        alert(
          "Booking updated successfully!"
        );


        closeForm();

        await loadBookings();


      } catch (error) {

        console.error(error);

        alert(error.message);

      }
    };


  // =====================================================
  // UPDATE STATUS
  // =====================================================

  const updateStatus =
    async (
      id,
      status
    ) => {

      try {

        const token =
          getToken();


        const response =
          await fetch(
            `${API_URL}/${id}`,
            {
              method: "PUT",

              headers: {

                "Content-Type":
                  "application/json",

                Authorization:
                  `Bearer ${token}`,

              },

              body:
                JSON.stringify({
                  status,
                }),
            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to update status"
          );
        }


        await loadBookings();


      } catch (error) {

        console.error(error);

        alert(error.message);

      }
    };


  // =====================================================
  // DELETE
  // =====================================================

  const deleteBooking =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Are you sure you want to delete this booking?"
        );


      if (!confirmDelete) {
        return;
      }


      try {

        const token =
          getToken();


        const response =
          await fetch(
            `${API_URL}/${id}`,
            {
              method: "DELETE",

              headers: {
                Authorization:
                  `Bearer ${token}`,
              },
            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to delete booking"
          );
        }


        alert(
          "Booking deleted successfully!"
        );


        await loadBookings();


      } catch (error) {

        console.error(error);

        alert(error.message);

      }
    };


  // =====================================================
  // SEARCH
  // =====================================================

  const filteredBookings =
    bookings.filter(
      (booking) => {

        const text =
          search
            .toLowerCase()
            .trim();


        if (!text) {
          return true;
        }


        const student =
          booking.user?.name ||
          "";

        const email =
          booking.user?.email ||
          "";

        const bus =
          booking.bus?.busNumber ||
          "";

        const route =
          booking.route?.name ||
          "";

        const source =
          booking.route?.source ||
          "";

        const destination =
          booking.route?.destination ||
          "";

        const status =
          booking.status ||
          "";


        return (

          student
            .toLowerCase()
            .includes(text)

          ||

          email
            .toLowerCase()
            .includes(text)

          ||

          bus
            .toLowerCase()
            .includes(text)

          ||

          route
            .toLowerCase()
            .includes(text)

          ||

          source
            .toLowerCase()
            .includes(text)

          ||

          destination
            .toLowerCase()
            .includes(text)

          ||

          status
            .toLowerCase()
            .includes(text)

        );

      }
    );


  // =====================================================
  // COUNTS
  // =====================================================

  const confirmed =
    bookings.filter(
      (booking) =>
        booking.status ===
        "confirmed"
    ).length;


  const cancelled =
    bookings.filter(
      (booking) =>
        booking.status ===
        "cancelled"
    ).length;


  // =====================================================
  // SELECTED ROUTE
  // =====================================================

  const selectedRoute =
    routes.find(
      (route) =>
        route._id ===
        form.route
    );


  // =====================================================
  // SELECTED BUS
  // =====================================================

  const selectedBus =
    buses.find(
      (bus) =>
        bus._id ===
        form.bus
    );


  // =====================================================
  // UI
  // =====================================================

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
            window.location.href =
              "/admin-dashboard"
          }
        >
          ← Dashboard
        </button>

      </header>


      {/* HERO */}

      <section className="bus-hero">

        <div>

          <div className="hero-label">
            BOOKING MANAGEMENT
          </div>


          <h1>

            Manage your
            <br />

            <strong>
              bus bookings.
            </strong>

          </h1>


          <p>
            Manage daily college
            bus bookings.
          </p>

        </div>


        <div className="fleet-stat">

          <span>
            TOTAL BOOKINGS
          </span>


          <strong>
            {bookings.length}
          </strong>


          <small>
            registered bookings
          </small>

        </div>

      </section>


      <main className="bus-content">


        {/* =================================================
            STATISTICS
        ================================================= */}

        <section className="bus-form-card">

          <div className="content-heading">

            <div>

              <span>
                BOOKING OVERVIEW
              </span>


              <h2>
                Booking Statistics
              </h2>

            </div>


            <button
              className="bus-submit"
              type="button"
              onClick={
                loadBookings
              }
            >
              Refresh →
            </button>

          </div>


          <div className="dashboard-grid">


            <div className="dashboard-card">

              <div className="card-icon">
                BK
              </div>

              <h2>
                Total Bookings
              </h2>

              <p>
                {bookings.length}
              </p>

            </div>


            <div className="dashboard-card">

              <div className="card-icon">
                ✓
              </div>

              <h2>
                Confirmed
              </h2>

              <p>
                {confirmed}
              </p>

            </div>


            <div className="dashboard-card">

              <div className="card-icon">
                X
              </div>

              <h2>
                Cancelled
              </h2>

              <p>
                {cancelled}
              </p>

            </div>


          </div>

        </section>


        {/* =================================================
            ADD / EDIT
        ================================================= */}

        <section className="bus-form-card">

          <div className="content-heading">

            <div>

              <span>
                BOOKING OPERATIONS
              </span>


              <h2>

                {editingBooking
                  ? "Edit Booking"
                  : "Add Booking"}

              </h2>

            </div>


            {!showForm && (

              <button
                className="bus-submit"
                type="button"
                onClick={
                  openAddForm
                }
              >
                + Add Booking
              </button>

            )}


            {showForm && (

              <button
                className="back-dashboard"
                type="button"
                onClick={
                  closeForm
                }
              >
                Close
              </button>

            )}

          </div>


          {showForm && (

            <form
              onSubmit={
                editingBooking
                  ? handleUpdateBooking
                  : handleAddBooking
              }
              style={{
                display:
                  "grid",
                gap:
                  "18px",
                marginTop:
                  "20px",
              }}
            >


              {/* STUDENT */}

              <div>

                <label>
                  Student
                </label>


                <select
                  name="user"
                  value={
                    form.user
                  }
                  onChange={
                    handleChange
                  }
                  required
                  style={{
                    width:
                      "100%",
                    padding:
                      "12px",
                    marginTop:
                      "6px",
                  }}
                >

                  <option value="">
                    Select Student
                  </option>


                  {students.map(
                    (student) => (

                      <option
                        key={
                          student._id
                        }
                        value={
                          student._id
                        }
                      >

                        {
                          student.name
                        }

                        {" - "}

                        {
                          student.email
                        }

                      </option>

                    )
                  )}

                </select>

              </div>


              {/* BUS */}

              <div>

                <label>
                  Bus
                </label>


                <select
                  name="bus"
                  value={
                    form.bus
                  }
                  onChange={
                    handleChange
                  }
                  required
                  style={{
                    width:
                      "100%",
                    padding:
                      "12px",
                    marginTop:
                      "6px",
                  }}
                >

                  <option value="">
                    Select Bus
                  </option>


                  {buses.map(
                    (bus) => (

                      <option
                        key={
                          bus._id
                        }
                        value={
                          bus._id
                        }
                      >

                        {
                          bus.busNumber
                        }

                        {" - Capacity: "}

                        {
                          bus.capacity
                        }

                      </option>

                    )
                  )}

                </select>


                {selectedBus && (

                  <small>
                    Capacity:{" "}
                    {
                      selectedBus.capacity
                    } seats
                  </small>

                )}

              </div>


              {/* ROUTE */}

              <div>

                <label>
                  Route
                </label>


                <select
                  name="route"
                  value={
                    form.route
                  }
                  onChange={
                    handleChange
                  }
                  required
                  style={{
                    width:
                      "100%",
                    padding:
                      "12px",
                    marginTop:
                      "6px",
                  }}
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
                          route._id
                        }
                      >

                        {
                          route.name
                        }

                        {" - ₹"}

                        {
                          route.fee
                        }

                      </option>

                    )
                  )}

                </select>


                {selectedRoute && (

                  <small>

                    Fee: ₹
                    {
                      selectedRoute.fee
                    }

                  </small>

                )}

              </div>


              {/* SEATS */}

              <div>

                <label>
                  Seat Numbers
                </label>


                <input
                  type="text"
                  name="seats"
                  value={
                    form.seats
                  }
                  onChange={
                    handleChange
                  }
                  placeholder=
                    "Example: 1, 2, 3"
                  required
                  style={{
                    width:
                      "100%",
                    padding:
                      "12px",
                    marginTop:
                      "6px",
                  }}
                />


                <small>
                  Enter seat numbers
                  separated by commas.
                </small>

              </div>


              {/* STATUS */}

              <div>

                <label>
                  Status
                </label>


                <select
                  name="status"
                  value={
                    form.status
                  }
                  onChange={
                    handleChange
                  }
                  style={{
                    width:
                      "100%",
                    padding:
                      "12px",
                    marginTop:
                      "6px",
                  }}
                >

                  <option value="confirmed">
                    Confirmed
                  </option>

                  <option value="cancelled">
                    Cancelled
                  </option>

                </select>

              </div>


              {/* BUTTON */}

              <button
                className="bus-submit"
                type="submit"
              >

                {editingBooking
                  ? "Update Booking →"
                  : "Add Booking →"}

              </button>


            </form>

          )}

        </section>


        {/* =================================================
            BOOKING LIST
        ================================================= */}

        <section className="bus-list-card">

          <div
            className="content-heading"
            style={{
              display:
                "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              gap:
                "20px",
              flexWrap:
                "wrap",
            }}
          >

            <div>

              <span>
                BOOKING DIRECTORY
              </span>


              <h2>
                All Bookings
              </h2>

            </div>


            <input
              type="text"
              value={
                search
              }
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              placeholder=
                "🔍 Search booking..."
              style={{
                width:
                  "280px",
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


          {loading ? (

            <div className="bus-empty">
              Loading bookings...
            </div>

          ) : filteredBookings.length ===
            0 ? (

            <div className="bus-empty">
              No bookings found.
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
                      EMAIL
                    </th>

                    <th>
                      BUS
                    </th>

                    <th>
                      ROUTE
                    </th>

                    <th>
                      SEATS
                    </th>

                    <th>
                      FEE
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

                  {filteredBookings.map(
                    (
                      booking,
                      index
                    ) => (

                      <tr
                        key={
                          booking._id
                        }
                      >

                        <td>
                          {
                            index + 1
                          }
                        </td>


                        <td>

                          <strong>
                            {
                              booking.user
                                ?.name ||
                              "-"
                            }
                          </strong>

                        </td>


                        <td>

                          {
                            booking.user
                              ?.email ||
                            "-"
                          }

                        </td>


                        <td>

                          {
                            booking.bus
                              ?.busNumber ||
                            "-"
                          }

                        </td>


                        <td>

                          {
                            booking.route
                              ?.name ||
                            "-"
                          }

                        </td>


                        <td>

                          {
                            booking.seats
                              ?.join(
                                ", "
                              ) ||
                            "-"
                          }

                        </td>


                        <td>

                          ₹
                          {
                            booking.route
                              ?.fee ??
                            0
                          }

                        </td>


                        <td>

                          <select
                            value={
                              booking.status
                            }
                            onChange={(e) =>
                              updateStatus(
                                booking._id,
                                e.target.value
                              )
                            }
                            style={{
                              padding:
                                "7px",
                              borderRadius:
                                "6px",
                            }}
                          >

                            <option value="confirmed">
                              Confirmed
                            </option>

                            <option value="cancelled">
                              Cancelled
                            </option>

                          </select>

                        </td>


                        <td>

                          <div
                            style={{
                              display:
                                "flex",
                              gap:
                                "8px",
                            }}
                          >

                            <button
                              type="button"
                              onClick={() =>
                                startEdit(
                                  booking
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
                              }}
                            >
                              Edit
                            </button>


                            <button
                              type="button"
                              onClick={() =>
                                deleteBooking(
                                  booking._id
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


export default BookingManagement;