const mongoose = require("mongoose");

// ======================================================
// USER SCHEMA
// ======================================================

const userSchema = new mongoose.Schema(
  {
    // ====================================================
    // BASIC DETAILS
    // ====================================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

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
    // STUDENT DETAILS
    // ====================================================

    branch: {
      type: String,
      default: "",
      trim: true,
    },

    route: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// ======================================================
// EXPORT
// ======================================================

module.exports = mongoose.model("User", userSchema);