const mongoose = require("mongoose");

const busSchema = new mongoose.Schema(
  {
    busNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    registrationNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },

    driverName: {
      type: String,
      required: true,
      trim: true
    },

    route: {
      type: String,
      required: true,
      trim: true
    },

    capacity: {
      type: Number,
      required: true
    },

    // ==============================
    // DEPARTURE TIME
    // ==============================

    departureTime: {
      type: String,
      default: ""
    },

    // ==============================
    // ARRIVAL TIME
    // ==============================

    arrivalTime: {
      type: String,
      default: ""
    },

    // ==============================
    // STATUS
    // ==============================

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Bus", busSchema);