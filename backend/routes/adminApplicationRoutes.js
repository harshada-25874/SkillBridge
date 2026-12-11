const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getAllJobApplications,
  getAllInternshipApplications,
  getAllApplications,
  updateJobApplicationStatus,
  updateInternshipApplicationStatus
} = require("../controllers/adminApplicationController");

const router = express.Router();


// Admin-only routes
router.use(
  authMiddleware,
  roleMiddleware("admin")
);


// Get all applications
router.get(
  "/",
  getAllApplications
);


// Get job applications
router.get(
  "/jobs",
  getAllJobApplications
);


// Get internship applications
router.get(
  "/internships",
  getAllInternshipApplications
);


// Update job application status
router.put(
  "/job/:id/status",
  updateJobApplicationStatus
);


// Update internship application status
router.put(
  "/internship/:id/status",
  updateInternshipApplicationStatus
);


module.exports = router;