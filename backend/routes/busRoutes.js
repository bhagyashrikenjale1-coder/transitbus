const express = require("express");

const {
  getBuses,
  getBusById,
  createBus,
  updateBus,
  deleteBus
} = require("../controllers/busController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==========================================
// GET ALL BUSES
// ==========================================

router.get(
  "/",
  protect,
  getBuses
);


// ==========================================
// GET SINGLE BUS
// ==========================================

router.get(
  "/:id",
  protect,
  getBusById
);


// ==========================================
// ADD BUS
// ==========================================

router.post(
  "/",
  protect,
  adminOnly,
  createBus
);


// ==========================================
// UPDATE BUS
// ==========================================

router.put(
  "/:id",
  protect,
  adminOnly,
  updateBus
);


// ==========================================
// DELETE BUS
// ==========================================

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteBus
);


module.exports = router;