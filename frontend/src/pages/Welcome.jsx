import { useNavigate } from "react-router-dom";

function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">

      {/* NAVBAR */}
      <nav className="welcome-nav">

        <div className="welcome-brand">

          <div className="welcome-logo">
            TB
          </div>

          <div>
            <div className="welcome-brand-name">
              TransitBus
            </div>

            <div className="welcome-brand-subtitle">
              SMART TRANSPORT MANAGEMENT
            </div>
          </div>

        </div>

        <div className="welcome-nav-status">
          SYSTEM ONLINE
        </div>

      </nav>


      {/* MAIN */}
      <main className="welcome-main">

        <section className="welcome-content">

          <div className="welcome-label">
            SMART TRANSIT MANAGEMENT SYSTEM
          </div>

          <h1 className="welcome-title">
            Move smarter.
            <br />
            <span>Travel better.</span>
          </h1>

          <p className="welcome-description">
            TransitBus makes bus transportation simple,
            organized and connected. Manage buses,
            routes and student travel from one
            professional platform.
          </p>


          <div className="welcome-actions">

            <button
              className="welcome-admin-btn"
              onClick={() =>
                navigate("/admin-login")
              }
            >
              Login as Admin →
            </button>

            <button
              className="welcome-student-btn"
              onClick={() =>
                navigate("/student-login")
              }
            >
              Login as Student →
            </button>

          </div>


          <div className="welcome-features">

            <div>
              <strong>01</strong>
              <span>Bus Management</span>
            </div>

            <div>
              <strong>02</strong>
              <span>Route Tracking</span>
            </div>

            <div>
              <strong>03</strong>
              <span>Student Services</span>
            </div>

          </div>

        </section>


        {/* RIGHT VISUAL */}

        <section className="welcome-visual">

          <div className="visual-circle"></div>

          <div className="visual-bus">
            🚌
          </div>

          <div className="visual-route-line"></div>


          <div className="welcome-visual-card">

            <span>
              NETWORK STATUS
            </span>

            <strong>
              ACTIVE
            </strong>

            <small>
              TransitBus Network
            </small>

          </div>


          <div className="visual-location location-one">
            <span></span>
            Mapusa
          </div>

          <div className="visual-location location-two">
            <span></span>
            Panaji
          </div>

        </section>

      </main>


      {/* FOOTER */}

      <footer className="welcome-footer">

        <span>
          TRANSITBUS © 2026
        </span>

        <span>
          SMART • SIMPLE • CONNECTED
        </span>

      </footer>

    </div>
  );
}

export default Welcome;