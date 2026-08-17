const express = require("express");

const {
  register,
  login,
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
  getMyProfile,
} = require("../controllers/authController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ======================================================
// AUTH
// ======================================================

router.post("/register", register);

router.post("/login", login);

// ======================================================
// STUDENT PROFILE
// ======================================================

router.get(
  "/me",
  protect,
  getMyProfile
);

// ======================================================
// ADMIN - STUDENT MANAGEMENT
// ======================================================

router.get(
  "/students",
  protect,
  adminOnly,
  getStudents
);

router.post(
  "/students",
  protect,
  adminOnly,
  createStudent
);

router.put(
  "/students/:id",
  protect,
  adminOnly,
  updateStudent
);

router.delete(
  "/students/:id",
  protect,
  adminOnly,
  deleteStudent
);

module.exports = router;