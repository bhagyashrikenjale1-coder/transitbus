const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    message: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: [
        "General",
        "Bus Update",
        "Route Update",
        "Important"
      ],
      default: "General"
    },

    audience: {
      type: String,
      enum: [
        "All Students",
        "Computer Engineering",
        "Other"
      ],
      default: "All Students"
    },

    expiryDate: {
      type: Date,
      default: null
    },

    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Published"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Notice", noticeSchema);