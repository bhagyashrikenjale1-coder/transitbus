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
              COLLEGE OF ENGINEERING PHALTAN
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
            COLLEGE OF ENGINEERING PHALTAN
          </div>

          <h1 className="welcome-title">
            Welcome to
            <br />
            <span>College of Engineering Phaltan</span>
            <br />
            Bus Management System
          </h1>

          <p className="welcome-description">
            Manage college bus transportation,
            routes, drivers and student travel
            from one simple and organized platform.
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
              <span>Route Management</span>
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
              College Bus Network
            </small>

          </div>


          <div className="visual-location location-one">
            <span></span>
            Phaltan
          </div>

          <div className="visual-location location-two">
            <span></span>
            College
          </div>

        </section>

      </main>


      {/* FOOTER */}

      <footer className="welcome-footer">

        <span>
          COLLEGE OF ENGINEERING PHALTAN © 2026
        </span>

        <span>
          SMART • SIMPLE • CONNECTED
        </span>

      </footer>

    </div>
  );
}

export default Welcome;