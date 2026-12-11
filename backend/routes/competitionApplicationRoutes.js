const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  applyForCompetition,
  getMyCompetitionApplications,
} = require("../controllers/competitionApplicationController");

const router = express.Router();

// ========================================
// Student applies for a competition
// ========================================
router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  applyForCompetition
);

// ========================================
// Get logged-in student's applications
// ========================================
router.get(
  "/my",
  authMiddleware,
  roleMiddleware("student"),
  getMyCompetitionApplications
);

module.exports = router;