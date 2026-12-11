const mongoose = require("mongoose");

const competitionApplicationSchema = new mongoose.Schema(
  {
    competitionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Competition",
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

competitionApplicationSchema.index(
  {
    competitionId: 1,
    studentId: 1,
  },
  {
    unique: true,
  }
);

const CompetitionApplication =
  mongoose.model(
    "CompetitionApplication",
    competitionApplicationSchema
  );

module.exports = CompetitionApplication;