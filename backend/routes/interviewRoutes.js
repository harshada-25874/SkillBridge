const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createInterview,
  getCompanyInterviews,
  getStudentInterviews,
  updateInterview,
} = require("../controllers/interviewController");

router.post(
  "/",
  authMiddleware,
  roleMiddleware("company"),
  createInterview
);

router.get(
  "/company",
  authMiddleware,
  roleMiddleware("company"),
  getCompanyInterviews
);

router.get(
  "/student",
  authMiddleware,
  roleMiddleware("student"),
  getStudentInterviews
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("company"),
  updateInterview
);

module.exports = router;