const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createInternship,
  getAllInternships,
  getInternshipById,
  updateInternship,
  deleteInternship
} = require("../controllers/internshipController");

const router = express.Router();

// Company creates internship
router.post(
  "/",
  authMiddleware,
  roleMiddleware("company"),
  createInternship
);

// Anyone can view internships
router.get(
  "/",
  getAllInternships
);

// Anyone can view single internship
router.get(
  "/:id",
  getInternshipById
);

// Company updates own internship
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("company"),
  updateInternship
);

// Company deletes own internship
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("company"),
  deleteInternship
);

module.exports = router;