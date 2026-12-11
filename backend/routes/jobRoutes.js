const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
} = require("../controllers/jobController");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("company"),
  createJob
);

router.get(
  "/",
  getAllJobs
);

router.get(
  "/:id",
  getJobById
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("company"),
  updateJob
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("company"),
  deleteJob
);

module.exports = router;