import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Invalid email or password"
        );
      }

      /*
       * Check whether logged-in user is actually admin
       */

      if (!data.user || data.user.role !== "admin") {
        throw new Error(
          "This account does not have admin access."
        );
      }

      /*
       * Save login information
       */

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "userRole",
        data.user.role
      );

      localStorage.setItem(
        "userId",
        data.user.id
      );

      localStorage.setItem(
        "userName",
        data.user.name
      );

      localStorage.setItem(
        "userEmail",
        data.user.email
      );

      /*
       * Go to Admin Dashboard
       */

      navigate("/admin-dashboard");

    } catch (error) {
      console.error(
        "Admin login error:",
        error
      );

      setError(
        error.message ||
        "Login failed. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* LOGO */}

        <div className="login-logo">
          TB
        </div>


        {/* HEADING */}

        <div
          style={{
            color: "#2f6f8f",
            fontSize: "10px",
            fontWeight: "800",
            letterSpacing: "2px",
            marginBottom: "10px",
          }}
        >
          TRANSITBUS ADMINISTRATION
        </div>

        <h1>
          Welcome back.
        </h1>

        <p>
          Sign in to manage your TransitBus
          operations.
        </p>


        {/* FORM */}

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          {/* EMAIL */}

          <div className="login-field">

            <label>
              ADMIN EMAIL
            </label>

            <input
              type="email"
              value={email}
              placeholder="Enter admin email"
              onChange={(e) =>
                setEmail(e.target.value)
              }
              autoComplete="email"
              required
            />

          </div>


          {/* PASSWORD */}

          <div className="login-field">

            <label>
              PASSWORD
            </label>

            <input
              type="password"
              value={password}
              placeholder="Enter password"
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="current-password"
              required
            />

          </div>


          {/* ERROR */}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}


          {/* LOGIN BUTTON */}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading
              ? "Signing in..."
              : "Continue to Dashboard →"}
          </button>

        </form>


        {/* BACK */}

        <button
          type="button"
          className="login-back"
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            border: "none",
            background: "transparent",
          }}
        >
          ← Back to Welcome
        </button>

      </div>

    </div>
  );
}

export default AdminLogin;