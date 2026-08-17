
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentLogin() {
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
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Invalid email or password"
        );
      }

      // ========================================
      // CHECK STUDENT ACCOUNT
      // ========================================

      if (
        !data.user ||
        data.user.role !== "student"
      ) {
        throw new Error(
          "Please login using a student account."
        );
      }

      // ========================================
      // SAVE LOGIN INFORMATION
      // ========================================

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "userRole",
        "student"
      );

      localStorage.setItem(
        "userId",
        data.user.id
      );

      localStorage.setItem(
        "userName",
        data.user.name || ""
      );

      localStorage.setItem(
        "userEmail",
        data.user.email || ""
      );

      // ========================================
      // SAVE BRANCH
      // ========================================

      localStorage.setItem(
        "userBranch",
        data.user.branch || ""
      );

      // ========================================
      // SAVE ROUTE
      // ========================================

      localStorage.setItem(
        "userRoute",
        data.user.route || ""
      );

      // ========================================
      // OPEN STUDENT DASHBOARD
      // ========================================

      navigate("/student-dashboard");

    } catch (error) {
      console.error(
        "Student login error:",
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


        {/* LABEL */}

        <div
          style={{
            color: "#2f6f8f",
            fontSize: "10px",
            fontWeight: "800",
            letterSpacing: "2px",
            marginBottom: "10px",
          }}
        >
          TRANSITBUS STUDENT PORTAL
        </div>


        {/* HEADING */}

        <h1>
          Welcome back.
        </h1>

        <p>
          Sign in to access your student
          transportation information.
        </p>


        {/* FORM */}

        <form
          className="login-form"
          onSubmit={handleLogin}
        >

          {/* EMAIL */}

          <div className="login-field">

            <label>
              STUDENT EMAIL
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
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
              placeholder="Enter your password"
              value={password}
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


// ==========================================
// IMPORTANT
// ==========================================

export default StudentLogin;

