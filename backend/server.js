
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

// ==========================================
// ROUTES
// ==========================================

const authRoutes = require("./routes/authRoutes");
const busRoutes = require("./routes/busRoutes");
const routeRoutes = require("./routes/routeRoutes");
const driverRoutes = require("./routes/driverRoutes");
const noticeRoutes = require("./routes/noticeRoutes");

// ==========================================
// ENVIRONMENT
// ==========================================

dotenv.config();

// ==========================================
// APP
// ==========================================

const app = express();

// ==========================================
// MIDDLEWARE
// ==========================================

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true
  })
);

// ==========================================
// DATABASE
// ==========================================

connectDB();

// ==========================================
// TEST API
// ==========================================

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Transit Bus API is running"
  });
});

// ==========================================
// API ROUTES
// ==========================================

// Authentication
app.use(
  "/api/auth",
  authRoutes
);

// Bus Management
app.use(
  "/api/buses",
  busRoutes
);

// Route Management
app.use(
  "/api/routes",
  routeRoutes
);

// Driver Management
app.use(
  "/api/drivers",
  driverRoutes
);

// Notice Management
app.use(
  "/api/notices",
  noticeRoutes
);

// ==========================================
// 404 API HANDLER
// ==========================================

app.use((req, res) => {
  res.status(404).json({
    message:
      `API route not found: ${req.method} ${req.originalUrl}`
  });
});

// ==========================================
// ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {
  console.error(
    "SERVER ERROR:",
    err
  );

  res.status(500).json({
    message: "Internal server error",
    error: err.message
  });
});

// ==========================================
// SERVER
// ==========================================

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});

