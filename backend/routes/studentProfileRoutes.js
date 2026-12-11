const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
  getStudentProfile,
  updateStudentProfile,
} = require("../controllers/studentProfileController");

const router = express.Router();

router.get("/", authMiddleware, getStudentProfile);

router.put(
  "/",
  authMiddleware,
  upload.fields([
    { name: "projectScreenshots", maxCount: 20 },
    { name: "certificateFiles", maxCount: 20 },
    { name: "achievementProofs", maxCount: 20 },
    { name: "resume", maxCount: 1 },
    { name: "profilePhoto", maxCount: 1 },
  ]),
  updateStudentProfile
);

module.exports = router;