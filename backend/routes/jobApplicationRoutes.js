const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  applyForJob,
  getMyApplications,
  getCompanyApplications,
  updateApplicationStatus
} = require("../controllers/jobApplicationController");

const router = express.Router();

// Student applies for a job
router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  applyForJob
);

// Student applications
router.get(
  "/my",
  authMiddleware,
  roleMiddleware("student"),
  getMyApplications
);

// Company applications
router.get(
  "/company",
  authMiddleware,
  roleMiddleware("company"),
  getCompanyApplications
);

router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("company"),
  updateApplicationStatus
);

module.exports = router;