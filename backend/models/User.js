const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // =========================
    // BASIC USER INFORMATION
    // =========================
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true
    },

    role: {
      type: String,
      enum: ["student", "company", "admin"],
      required: true
    },

    companyStatus: {
  type: String,
  enum: ["Pending", "Approved", "Rejected"],
  default: "Pending"
},

    // =========================
    // STUDENT PROFILE
    // =========================
    photo: {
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
      type: String,
      default: ""
    },

    cgpa: {
      type: String,
      default: ""
    },

    skills: {
      type: [String],
      default: []
    },

    languages: {
      type: [String],
      default: []
    },

    projects: {
      type: [String],
      default: []
    },

    certifications: {
      type: [String],
      default: []
    },

    achievements: {
      type: [String],
      default: []
    },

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
    },

    // =========================
    // PASSWORD RESET
    // =========================
    resetPasswordToken: {
      type: String,
      default: undefined
    },

    resetPasswordExpires: {
      type: Date,
      default: undefined
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model("User", userSchema);

module.exports = User;