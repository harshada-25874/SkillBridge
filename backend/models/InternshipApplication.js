
const mongoose = require("mongoose");

const internshipApplicationSchema = new mongoose.Schema(
  {
    internshipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Internship",
      required: true,
    },

    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    coverLetter: {
      type: String,
      default: "",
    },

    resume: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Under Review",
        "Shortlisted",
        "Rejected",
        "Selected",
      ],
      default: "Applied",
    },
  },
  {
    timestamps: true,
  }
);


// Prevent the same student from applying
// to the same internship more than once
internshipApplicationSchema.index(
  {
    internshipId: 1,
    studentId: 1,
  },
  {
    unique: true,
  }
);


const InternshipApplication = mongoose.model(
  "InternshipApplication",
  internshipApplicationSchema
);

module.exports = InternshipApplication;