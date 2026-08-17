const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    licenseNumber: {
      type: String,
      required: true,
      unique: true
    },

    experienceYears: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: ["available", "assigned", "off-duty"],
      default: "available"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Driver", driverSchema);