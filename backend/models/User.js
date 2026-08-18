const mongoose = require("mongoose");

// ======================================================
// USER SCHEMA
// ======================================================

const userSchema = new mongoose.Schema(
  {
    // ====================================================
    // NAME
    // ====================================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    // ====================================================
    // EMAIL
    // ====================================================

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    // ====================================================
    // PASSWORD
    // ====================================================

    password: {
      type: String,
      required: true,
    },

    // ====================================================
    // ROLE
    // ====================================================

    role: {
      type: String,
      enum: ["admin", "student"],
      default: "student",
    },

    // ====================================================
    // STUDENT BRANCH
    // ====================================================

    branch: {
      type: String,
      default: "",
      trim: true,
    },

    // ====================================================
    // STUDENT ROUTE
    // IMPORTANT: ROUTE IS NOW OBJECTID
    // ====================================================

    route: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Route",
      default: null,
    },

    // ====================================================
    // OLD / DIRECT FEE
    // ====================================================

    fee: {
      type: Number,
      default: 0,
    },
  },

  {
    timestamps: true,
  }
);

// ======================================================
// USER MODEL
// ======================================================

const User = mongoose.model(
  "User",
  userSchema
);

module.exports = User;