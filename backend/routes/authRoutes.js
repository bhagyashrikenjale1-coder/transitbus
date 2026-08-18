const express = require("express");

const {
  register,
  login,
  getProfile,
  getStudents,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/authController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const router = express.Router();

// ======================================================
// REGISTER
// ======================================================

router.post("/register", register);

// ======================================================
// LOGIN
// ======================================================

router.post("/login", login);

// ======================================================
// CURRENT USER PROFILE
// ======================================================

router.get(
  "/profile",
  protect,
  getProfile
);

// ======================================================
// GET ALL STUDENTS
// ======================================================

router.get(
  "/students",
  protect,
  adminOnly,
  getStudents
);

// ======================================================
// ADD STUDENT
// ======================================================

router.post(
  "/students",
  protect,
  adminOnly,
  register
);

// ======================================================
// GET USER BY ID
// ======================================================

router.get(
  "/users/:id",
  protect,
  adminOnly,
  getUserById
);

// ======================================================
// UPDATE STUDENT
// ======================================================

router.put(
  "/students/:id",
  protect,
  adminOnly,
  updateUser
);

// ======================================================
// DELETE STUDENT
// ======================================================

router.delete(
  "/students/:id",
  protect,
  adminOnly,
  deleteUser
);

module.exports = router;