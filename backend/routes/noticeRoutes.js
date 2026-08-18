
const express = require("express");

const router = express.Router();

// ==========================================
// CONTROLLER
// ==========================================

const {
  getNotices,
  getStudentNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice
} = require("../controllers/noticeController");

// ==========================================
// AUTH MIDDLEWARE
// ==========================================

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");


// =====================================================
// STUDENT NOTICES
// =====================================================
// Student ला Published आणि active notices पाहता येतील.
//
// IMPORTANT:
// या route ला adminOnly लावलेले नाही.
// त्यामुळे Student ला 403 "Admin access required"
// error येणार नाही.
//
// URL:
// GET http://localhost:5000/api/notices/student
// =====================================================

router.get(
  "/student",
  protect,
  getStudentNotices
);


// =====================================================
// ADMIN - GET ALL NOTICES
// =====================================================
// URL:
// GET http://localhost:5000/api/notices
// =====================================================

router.get(
  "/",
  protect,
  adminOnly,
  getNotices
);


// =====================================================
// ADMIN - GET SINGLE NOTICE
// =====================================================
// URL:
// GET http://localhost:5000/api/notices/:id
// =====================================================

router.get(
  "/:id",
  protect,
  adminOnly,
  getNoticeById
);


// =====================================================
// ADMIN - CREATE NOTICE
// =====================================================
// URL:
// POST http://localhost:5000/api/notices
// =====================================================

router.post(
  "/",
  protect,
  adminOnly,
  createNotice
);


// =====================================================
// ADMIN - UPDATE NOTICE
// =====================================================
// URL:
// PUT http://localhost:5000/api/notices/:id
// =====================================================

router.put(
  "/:id",
  protect,
  adminOnly,
  updateNotice
);


// =====================================================
// ADMIN - DELETE NOTICE
// =====================================================
// URL:
// DELETE http://localhost:5000/api/notices/:id
// =====================================================

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteNotice
);


// =====================================================
// EXPORT
// =====================================================

module.exports = router;

