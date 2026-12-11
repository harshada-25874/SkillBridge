const mongoose = require("mongoose");

const internshipSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    company: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    country: {
      type: String,
      required: true
    },

    workMode: {
      type: String,
      enum: ["Remote", "Hybrid", "On-site"],
      required: true
    },

    duration: {
      type: String,
      required: true
    },

    stipend: {
      type: String,
      default: "Unpaid"
    },

    skills: {
      type: [String],
      default: []
    },

    responsibilities: {
      type: [String],
      default: []
    },

    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Internship = mongoose.model("Internship", internshipSchema);

module.exports = Internship;