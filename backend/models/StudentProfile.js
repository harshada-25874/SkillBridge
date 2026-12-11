const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    photo: {
      type: String,
      default: ""
    },

    name: {
      type: String,
      default: ""
    },

    email: {
      type: String,
      default: ""
    },

    college: {
      type: String,
      default: ""
    },

    phone: {
      type: String,
      default: ""
    },

    degree: {
      type: String,
      default: ""
    },

    branch: {
      type: String,
      default: ""
    },

    graduationYear: {
      type: Number
    },

    cgpa: {
      type: Number
    },

    skills: {
      type: [String],
      default: []
    },

    languages: {
      type: [String],
      default: []
    },
projects: [
  {
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    technologies: { type: [String], default: [] },
    github: { type: String, default: "" },
    screenshot: { type: String, default: "" },
    id: { type: Number }
  }
],

certifications: [
  {
    name: { type: String, default: "" },
    organization: { type: String, default: "" },
    certificate: { type: String, default: "" },
    id: { type: Number }
  }
],

achievements: [
  {
    title: { type: String, default: "" },
    year: { type: String, default: "" },
    proof: { type: String, default: "" },
    id: { type: Number }
  }
],

    github: {
      type: String,
      default: ""
    },

    linkedin: {
      type: String,
      default: ""
    },

    resume: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const StudentProfile = mongoose.model(
  "StudentProfile",
  studentProfileSchema
);

module.exports = StudentProfile;