const express = require("express");

const {
  getDrivers,
  getDriverById,
  createDriver,
  updateDriver,
  deleteDriver
} = require("../controllers/driverController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==========================================
// GET ALL DRIVERS
// ==========================================

router.get(
  "/",
  protect,
  getDrivers
);


// ==========================================
// GET SINGLE DRIVER
// ==========================================

router.get(
  "/:id",
  protect,
  getDriverById
);


// ==========================================
// ADD DRIVER
// ==========================================

router.post(
  "/",
  protect,
  adminOnly,
  createDriver
);


// ==========================================
// UPDATE DRIVER
// ==========================================

router.put(
  "/:id",
  protect,
  adminOnly,
  updateDriver
);


// ==========================================
// DELETE DRIVER
// ==========================================

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteDriver
);


module.exports = router;