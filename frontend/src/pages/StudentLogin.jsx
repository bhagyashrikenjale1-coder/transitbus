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
        password: password,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "Invalid email or password"
    );
  }

  if (!data.user) {
    throw new Error("Student information not found");
  }

  if (data.user.role !== "student") {
    throw new Error("Please use a student account.");
  }

  localStorage.setItem("token", data.token);
  localStorage.setItem("userRole", "student");
  localStorage.setItem("userId", data.user.id || "");
  localStorage.setItem("userName", data.user.name || "");
  localStorage.setItem("userEmail", data.user.email || "");

  localStorage.setItem(
    "studentBranch",
    data.user.branch || ""
  );

  localStorage.setItem(
    "studentRoute",
    data.user.route || ""
  );

  localStorage.setItem(
    "studentFee",
    data.user.fee || 0
  );

  localStorage.setItem(
    "studentData",
    JSON.stringify(data.user)
  );

  navigate("/student-dashboard");
} catch (error) {
  console.error("Student Login Error:", error);

  setError(
    error.message || "Login failed. Please try again."
  );
} finally {
  setLoading(false);
}


};

return ( <div className="login-page"> <div className="login-card">


    <div className="login-logo">
      TB
    </div>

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

    <h1>Welcome back.</h1>

    <p>
      Sign in to view your student
      transportation information.
    </p>

    <form
      className="login-form"
      onSubmit={handleLogin}
    >

      <div className="login-field">
        <label>STUDENT EMAIL</label>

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

      <div className="login-field">
        <label>PASSWORD</label>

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

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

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

export default StudentLogin;
