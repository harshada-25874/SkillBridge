const mongoose = require("mongoose");

const assessmentQuestionSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: true,
      trim: true,
    },

    sourceId: {
      type: String,
      required: true,
      trim: true,
    },

    active: {
  type: Boolean,
  default: true,
},

    question: {
      type: String,
      required: true,
      trim: true,
    },

    options: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => value.length === 4,
        message: "Exactly 4 options are required",
      },
    },

    answer: {
      type: String,
      required: true,
      trim: true,
    },

    createdBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
},
  },
  {
    timestamps: true,
  }
);

assessmentQuestionSchema.index(
  { skill: 1, sourceId: 1 },
  { unique: true }
);

const AssessmentQuestion = mongoose.model(
  "AssessmentQuestion",
  assessmentQuestionSchema
);

module.exports = AssessmentQuestion;