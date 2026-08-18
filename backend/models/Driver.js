const mongoose = require("mongoose");

// ======================================================
// DRIVER SCHEMA
// ======================================================

const driverSchema = new mongoose.Schema(
  {
    // ====================================================
    // DRIVER NAME
    // ====================================================

    name: {
      type: String,
      required: true,
      trim: true,
    },

    // ====================================================
    // DRIVER PHONE
    // ====================================================

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    // ====================================================
    // DRIVER ROUTE
    // ====================================================

    route: {
      type: String,
      default: "",
      trim: true,
    },

    // ====================================================
    // LICENSE NUMBER
    // ====================================================

    licenseNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    // ====================================================
    // EXPERIENCE
    // ====================================================

    experienceYears: {
      type: Number,
      default: 0,
    },

    // ====================================================
    // DRIVER STATUS
    // ====================================================

    status: {
      type: String,
      enum: [
        "available",
        "assigned",
        "off-duty",
      ],
      default: "available",
    },
  },

  {
    timestamps: true,
  }
);

// ======================================================
// DRIVER MODEL
// ======================================================

module.exports = mongoose.model(
  "Driver",
  driverSchema
);