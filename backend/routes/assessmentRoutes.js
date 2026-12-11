const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");



const {
  getAssessmentQuestions,
  submitAssessment,
  getAllAssessmentQuestions,
  createAssessmentQuestion,
  updateAssessmentQuestion,
  deleteAssessmentQuestion,
  updateAssessmentStatus,
  bulkCreateAssessmentQuestions,
} = require("../controllers/assessmentController");

const router = express.Router();

// =====================================================
// ADMIN ASSESSMENT ROUTES
// =====================================================

router.get(
  "/admin/questions",
  authMiddleware,
  roleMiddleware("admin"),
  getAllAssessmentQuestions
);

router.post(
  "/admin/questions",
  authMiddleware,
  roleMiddleware("admin"),
  createAssessmentQuestion
);

router.put(
  "/admin/questions/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateAssessmentQuestion
);

router.delete(
  "/admin/questions/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteAssessmentQuestion
);

router.put(
  "/admin/status/:skill",
  authMiddleware,
  roleMiddleware("admin"),
  updateAssessmentStatus
);

router.post(
  "/admin/sync",
  authMiddleware,
  roleMiddleware("admin"),
  bulkCreateAssessmentQuestions
);

// =====================================================
// STUDENT ASSESSMENT ROUTES
// =====================================================

router.get(
  "/questions/:skill",
  authMiddleware,
  roleMiddleware("student"),
  getAssessmentQuestions
);

router.post(
  "/submit",
  authMiddleware,
  roleMiddleware("student"),
  submitAssessment
);

module.exports = router;