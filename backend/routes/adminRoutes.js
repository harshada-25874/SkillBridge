const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  getAllUsers,
  getAllStudents,
  getAllCompanies,
  deleteUser,
  getAllJobsAdmin,
  deleteJobAdmin,
  getAllInternshipsAdmin,
  deleteInternshipAdmin,
  updateCompanyStatusAdmin
} = require("../controllers/adminController");

const router = express.Router();


// Every route below requires admin
router.use(
  authMiddleware,
  roleMiddleware("admin")
);


// Users
router.get(
  "/users",
  getAllUsers
);

router.get(
  "/students",
  getAllStudents
);

router.get(
  "/companies",
  getAllCompanies
);

router.put(
  "/companies/:id/status",
  updateCompanyStatusAdmin
);

router.delete(
  "/users/:id",
  deleteUser
);


// Jobs
router.get(
  "/jobs",
  getAllJobsAdmin
);

router.delete(
  "/jobs/:id",
  deleteJobAdmin
);


// Internships
router.get(
  "/internships",
  getAllInternshipsAdmin
);

router.delete(
  "/internships/:id",
  deleteInternshipAdmin
);


module.exports = router;