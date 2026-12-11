const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getStudentDashboard
} = require("../controllers/studentDashboardController");

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  getStudentDashboard
);

module.exports = router;