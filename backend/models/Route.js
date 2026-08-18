
const mongoose = require("mongoose");

const routeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    source: {
      type: String,
      required: true,
      trim: true
    },

    destination: {
      type: String,
      required: true,
      trim: true
    },

    stops: {
      type: [String],
      default: []
    },

    distanceKm: {
      type: Number,
      default: 0
    },

    estimatedMinutes: {
      type: Number,
      default: 0
    },

    fee: {
      type: Number,
      required: true,
      default: 0
    },

    // ==========================================
    // ASSIGNED DRIVER
    // ==========================================

    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Driver",
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Route",
  routeSchema
);

