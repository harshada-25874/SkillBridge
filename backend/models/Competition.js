const mongoose = require("mongoose");

const competitionSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    organizer: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      default: "",
      trim: true,
    },

    mode: {
      type: String,
      default: "Online",
      trim: true,
    },

    date: {
      type: String,
      default: "",
    },

    deadline: {
      type: String,
      default: "",
    },

    prize: {
      type: String,
      default: "",
    },

    teamSize: {
      type: String,
      default: "",
    },

    level: {
      type: String,
      default: "",
    },

    eligibility: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    skills: {
      type: [String],
      default: [],
    },

    registrationUrl: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Competition",
  competitionSchema
);