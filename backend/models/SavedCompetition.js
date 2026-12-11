const mongoose = require("mongoose");

const savedCompetitionSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    competition: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Competition",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

savedCompetitionSchema.index(
  {
    student: 1,
    competition: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model(
  "SavedCompetition",
  savedCompetitionSchema
);