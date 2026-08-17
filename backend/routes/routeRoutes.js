const express = require("express");

const {
  getRoutes,
  getRouteById,
  createRoute,
  updateRoute,
  deleteRoute
} = require("../controllers/routeController");

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();


// ==========================================
// GET ALL ROUTES
// ==========================================

router.get(
  "/",
  protect,
  getRoutes
);


// ==========================================
// GET SINGLE ROUTE
// ==========================================

router.get(
  "/:id",
  protect,
  getRouteById
);


// ==========================================
// ADD ROUTE
// ADMIN ONLY
// ==========================================

router.post(
  "/",
  protect,
  adminOnly,
  createRoute
);


// ==========================================
// UPDATE ROUTE
// ADMIN ONLY
// ==========================================

router.put(
  "/:id",
  protect,
  adminOnly,
  updateRoute
);


// ==========================================
// DELETE ROUTE
// ADMIN ONLY
// ==========================================

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteRoute
);


module.exports = router;