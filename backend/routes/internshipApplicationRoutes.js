const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  applyForInternship,
  getMyInternshipApplications,
  getCompanyInternshipApplications,
  updateInternshipApplicationStatus,
  updateInternshipApplicationStatusAdmin,
  getAllInternshipApplicationsAdmin
} = require("../controllers/internshipApplicationController");

const router = express.Router();


// Student applies for internship
router.post(
  "/",
  authMiddleware,
  roleMiddleware("student"),
  applyForInternship
);




// Student views own applications
router.get(
  "/my",
  authMiddleware,
  roleMiddleware("student"),
  getMyInternshipApplications
);


// Company views applications
router.get(
  "/company",
  authMiddleware,
  roleMiddleware("company"),
  getCompanyInternshipApplications
);


router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  getAllInternshipApplicationsAdmin
);

router.put(
  "/admin/:id/status",
  authMiddleware,
  roleMiddleware("admin"),
  updateInternshipApplicationStatusAdmin
);

// Company updates application status
router.put(
  "/:id/status",
  authMiddleware,
  roleMiddleware("company"),
  updateInternshipApplicationStatus
);


module.exports = router;