const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    coverLetter: {
      type: String,
      default: ""
    },

    resume: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Under Review",
        "Shortlisted",
        "Rejected",
        "Selected"
      ],
      default: "Applied"
    }
  },
  {
    timestamps: true
  }
);

jobApplicationSchema.index(
  { jobId: 1, studentId: 1 },
  { unique: true }
);

const JobApplication = mongoose.model(
  "JobApplication",
  jobApplicationSchema
);

module.exports = JobApplication;