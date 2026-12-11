const AssessmentQuestion = require("../models/AssessmentQuestion");

// =====================================================
// ADMIN - GET ALL QUESTIONS
// =====================================================
const getAllAssessmentQuestions = async (req, res) => {
  try {
    const questions = await AssessmentQuestion.find()
  .sort({ createdAt: 1 })
  .populate("createdBy", "name email")
  .lean();

    res.status(200).json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error("Get all assessment questions error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch assessment questions.",
    });
  }
};

// =====================================================
// ADMIN - ADD QUESTION
// =====================================================
const createAssessmentQuestion = async (req, res) => {
  try {
  const {
  skill,
  sourceId,
  question,
  options,
  answer,
} = req.body;

    if (
      !skill ||
      !question ||
      !Array.isArray(options) ||
      options.length !== 4 ||
      !answer
    ) {
      return res.status(400).json({
        success: false,
        message: "Skill, question, 4 options and answer are required.",
      });
    }

    if (!options.includes(answer)) {
      return res.status(400).json({
        success: false,
        message: "Correct answer must match one of the options.",
      });
    }
const newQuestion = await AssessmentQuestion.create({
  skill,
  sourceId,
  question,
  options,
  answer,
  active: true,
  createdBy: req.user.userId,
});
    res.status(201).json({
      success: true,
      message: "Question added successfully.",
      question: newQuestion,
    });
  } catch (error) {
    console.error("Create assessment question error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to add assessment question.",
    });
  }
};

// =====================================================
// ADMIN - UPDATE QUESTION
// =====================================================
const updateAssessmentQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      skill,
      question,
      options,
      answer,
    } = req.body;

    if (
      !skill ||
      !question ||
      !Array.isArray(options) ||
      options.length !== 4 ||
      !answer
    ) {
      return res.status(400).json({
        success: false,
        message: "Skill, question, 4 options and answer are required.",
      });
    }

    if (!options.includes(answer)) {
      return res.status(400).json({
        success: false,
        message: "Correct answer must match one of the options.",
      });
    }

    const updatedQuestion =
      await AssessmentQuestion.findByIdAndUpdate(
        id,
        {
          skill,
          question,
          options,
          answer,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedQuestion) {
      return res.status(404).json({
        success: false,
        message: "Question not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Question updated successfully.",
      question: updatedQuestion,
    });
  } catch (error) {
    console.error("Update assessment question error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update assessment question.",
    });
  }
};

// =====================================================
// ADMIN - DELETE QUESTION
// =====================================================
const deleteAssessmentQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const question =
      await AssessmentQuestion.findByIdAndDelete(id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Question deleted successfully.",
    });
  } catch (error) {
    console.error("Delete assessment question error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to delete assessment question.",
    });
  }
};

// =====================================================
// ADMIN - ENABLE / DISABLE ASSESSMENT
// =====================================================
const updateAssessmentStatus = async (req, res) => {
  try {
    const { skill } = req.params;
    const { active } = req.body;

    if (typeof active !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Active status must be true or false.",
      });
    }

    await AssessmentQuestion.updateMany(
      { skill },
      { active }
    );

    res.status(200).json({
      success: true,
      message: `Assessment ${active ? "enabled" : "disabled"} successfully.`,
    });
  } catch (error) {
    console.error("Update assessment status error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update assessment status.",
    });
  }
};

// =====================================================
// ADMIN - BULK CREATE QUESTIONS
// Used to move existing questionBanks into MongoDB
// =====================================================
const bulkCreateAssessmentQuestions = async (req, res) => {
  try {
    const { questions } = req.body;

    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Questions array is required.",
      });
    }

    const existingQuestions = await AssessmentQuestion.find();

    const existingKeys = new Set(
      existingQuestions.map(
        (item) => `${item.skill}|||${item.question}`
      )
    );

    const questionsToCreate = questions
  .filter(
    (item) =>
      item.skill &&
      item.sourceId &&
      item.question &&
      Array.isArray(item.options) &&
      item.options.length === 4 &&
      item.answer &&
      item.options.includes(item.answer) &&
      !existingKeys.has(
        `${item.skill}|||${item.question}`
      )
  )
  .map((item) => ({
    skill: item.skill,
    sourceId: String(item.sourceId),
    question: item.question,
    options: item.options,
    answer: item.answer,
    active: true,
    createdBy: req.user.userId,
  }));

    if (questionsToCreate.length > 0) {
      await AssessmentQuestion.insertMany(
        questionsToCreate
      );
    }

    const allQuestions =
      await AssessmentQuestion.find().sort({
        createdAt: 1,
      });

    res.status(200).json({
      success: true,
      message: "Assessment questions synchronized successfully.",
      questions: allQuestions,
      added: questionsToCreate.length,
    });
  } catch (error) {
    console.error(
      "Bulk assessment question error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to synchronize assessment questions.",
    });
  }
};

// =====================================================
// STUDENT - GET QUESTIONS
// Correct answer is NEVER sent
// =====================================================
const getAssessmentQuestions = async (req, res) => {
  try {
    const { skill } = req.params;

   const allQuestions = await AssessmentQuestion.find({
  skill,
})
  .select("_id skill question options active")
  .sort({ createdAt: 1 })
  .lean();

if (!allQuestions.length) {
  return res.status(404).json({
    success: false,
    message: "No assessment found for this skill.",
  });
}

const isAssessmentActive = allQuestions.some(
  (question) => question.active === true
);

if (!isAssessmentActive) {
  return res.status(403).json({
    success: false,
    message: "This assessment is currently disabled by the admin.",
    disabled: true,
  });
}

const questions = allQuestions
  .filter((question) => question.active === true)
  .map((question) => ({
    _id: question._id,
    skill: question.skill,
    question: question.question,
    options: question.options,
  }));

    res.status(200).json({
      success: true,
      questions: questions.map((q) => ({
        id: String(q._id),
        skill: q.skill,
        question: q.question,
        options: q.options,
      })),
    });
  } catch (error) {
    console.error(
      "Get student assessment questions error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch assessment questions.",
    });
  }
};

// =====================================================
// STUDENT - SUBMIT ASSESSMENT
// =====================================================
const submitAssessment = async (req, res) => {
  try {
    const { skill, answers } = req.body;

    if (!skill) {
      return res.status(400).json({
        success: false,
        message: "Skill is required.",
      });
    }

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: "Answers must be an array.",
      });
    }

    const questionIds = answers
      .map((item) => item.questionId)
      .filter(Boolean);

    const questions = await AssessmentQuestion.find({
      _id: { $in: questionIds },
      skill,
      active: true,
    }).select("_id question options answer");

    let score = 0;

    const questionMap = new Map();

    questions.forEach((question) => {
      questionMap.set(
        String(question._id),
        question
      );
    });

    const incorrectQuestions = [];

    answers.forEach((submittedAnswer) => {
      const question = questionMap.get(
        String(submittedAnswer.questionId)
      );

      if (!question) {
        return;
      }

      const userAnswer =
        submittedAnswer.answer || "";

      const isCorrect =
        userAnswer === question.answer;

      if (isCorrect) {
        score++;
      } else {
        incorrectQuestions.push({
          questionId: question._id,
          question: question.question,
          yourAnswer: userAnswer,
          correctAnswer: question.answer,
        });
      }
    });

    const total = questions.length;

    const percentage =
      total > 0
        ? Math.round((score / total) * 100)
        : 0;

    return res.status(200).json({
      success: true,
      skill,
      score,
      total,
      percentage,
      incorrectQuestions,
    });
  } catch (error) {
    console.error(
      "Submit assessment error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Server error while submitting assessment.",
    });
  }
};
module.exports = {
  getAllAssessmentQuestions,
  createAssessmentQuestion,
  updateAssessmentQuestion,
  deleteAssessmentQuestion,
  updateAssessmentStatus,
  bulkCreateAssessmentQuestions,
  getAssessmentQuestions,
  submitAssessment,
};