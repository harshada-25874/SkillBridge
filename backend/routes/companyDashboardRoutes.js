const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  getCompanyDashboard
} = require("../controllers/companyDashboardController");

const router = express.Router();

router.get(
  "/",
  authMiddleware,
  roleMiddleware("company"),
  getCompanyDashboard
);

module.exports = router;