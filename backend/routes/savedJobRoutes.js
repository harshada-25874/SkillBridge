const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  saveJob,
  removeSavedJob,
  getSavedJobs,
  checkSavedJob
} = require("../controllers/savedJobController");

const router = express.Router();


// Save a job
router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  saveJob
);


// Get saved jobs
router.get(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  getSavedJobs
);


// Check saved status
router.get(
  "/check/:jobId",
  authMiddleware,
  roleMiddleware("student"),
  checkSavedJob
);


// Remove saved job
router.delete(
  "/:jobId",
  authMiddleware,
  roleMiddleware("student"),
  removeSavedJob
);


module.exports = router;