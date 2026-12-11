const StudentProfile = require("../models/StudentProfile");
const User = require("../models/User");

const getStudentProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const profile = await StudentProfile.findOne({ userId });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Student profile not found",
      });
    }

    res.status(200).json({
      success: true,
      profile,
    });
  } catch (error) {
    console.error("Get student profile error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching profile",
    });
  }
};

const updateStudentProfile = async (req, res) => {
  try {
    const userId = req.user.userId;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const {
      name,
      email,
      phone,
      college,
      degree,
      branch,
      graduationYear,
      cgpa,
      skills,
      languages,
      projects,
      certifications,
      achievements,
      github,
      linkedin,
    } = req.body;

    let profile = await StudentProfile.findOne({ userId });

    if (!profile) {
      profile = new StudentProfile({
        userId,
        name: name || user.name,
        email: email || user.email,
      });
    }

    profile.name = name ?? profile.name;
    profile.email = email ?? profile.email;
    profile.phone = phone ?? profile.phone;
    profile.college = college ?? profile.college;
    profile.degree = degree ?? profile.degree;
    profile.branch = branch ?? profile.branch;
    profile.graduationYear = graduationYear
      ? Number(graduationYear)
      : profile.graduationYear;
    profile.cgpa = cgpa ? Number(cgpa) : profile.cgpa;
/*
    profile.skills = skills
      ? typeof skills === "string"
        ? JSON.parse(skills)
        : skills
      : profile.skills;

    profile.languages = languages
      ? typeof languages === "string"
        ? JSON.parse(languages)
        : languages
      : profile.languages;
*/



profile.skills = skills
  ? typeof skills === "string" ? JSON.parse(skills) : skills
  : profile.skills;

profile.languages = languages
  ? typeof languages === "string" ? JSON.parse(languages) : languages
  : profile.languages;

  
    profile.projects = projects
      ? typeof projects === "string"
        ? JSON.parse(projects)
        : projects
      : profile.projects;

    profile.certifications = certifications
      ? typeof certifications === "string"
        ? JSON.parse(certifications)
        : certifications
      : profile.certifications;

    profile.achievements = achievements
      ? typeof achievements === "string"
        ? JSON.parse(achievements)
        : achievements
      : profile.achievements;

    profile.github = github ?? profile.github;
    profile.linkedin = linkedin ?? profile.linkedin;

    /*
    ==========================================
    PROFILE PHOTO
    ==========================================
    */

    if (
      req.files &&
      req.files.profilePhoto &&
      req.files.profilePhoto[0]
    ) {
      profile.photo =
        `/uploads/${req.files.profilePhoto[0].filename}`;
    }

   
    /*
==========================================
PROJECT SCREENSHOTS
==========================================
*/

const projectScreenshotMap = req.body.projectScreenshotMap
  ? JSON.parse(req.body.projectScreenshotMap)
  : [];

if (req.files?.projectScreenshots) {
  projectScreenshotMap.forEach(({ id, mongoId, fileIndex }) => {
    const file = req.files.projectScreenshots[fileIndex];

    const project = profile.projects.find(
      (item) =>
        (id && String(item.id) === String(id)) ||
        (mongoId && String(item._id) === String(mongoId))
    );

    if (project && file) {
      project.screenshot = `/uploads/${file.filename}`;
    }
  });
}

    /*
==========================================
CERTIFICATE FILES
==========================================
*/

const certificateFileMap = req.body.certificateFileMap
  ? JSON.parse(req.body.certificateFileMap)
  : [];

if (req.files?.certificateFiles) {
  certificateFileMap.forEach(({ id, mongoId, fileIndex }) => {
    const file = req.files.certificateFiles[fileIndex];

    const certification = profile.certifications.find(
      (item) =>
        (id && String(item.id) === String(id)) ||
        (mongoId && String(item._id) === String(mongoId))
    );

    if (certification && file) {
      certification.certificate = `/uploads/${file.filename}`;
    }
  });
}
/*
==========================================
ACHIEVEMENT PROOFS
==========================================
*/

const achievementProofMap = req.body.achievementProofMap
  ? JSON.parse(req.body.achievementProofMap)
  : [];

if (req.files?.achievementProofs) {
  achievementProofMap.forEach(({ id, mongoId, fileIndex }) => {
    const file = req.files.achievementProofs[fileIndex];

    const achievement = profile.achievements.find(
      (item) =>
        (id && String(item.id) === String(id)) ||
        (mongoId && String(item._id) === String(mongoId))
    );

    if (achievement && file) {
      achievement.proof = `/uploads/${file.filename}`;
    }
  });
}

    /*
    ==========================================
    RESUME
    ==========================================
    */

    if (
      req.files &&
      req.files.resume &&
      req.files.resume[0]
    ) {
      profile.resume =
        `/uploads/${req.files.resume[0].filename}`;
    }

    await profile.save();

    res.status(200).json({
      success: true,
      message: "Student profile saved successfully",
      profile,
    });
  } catch (error) {
    console.error("Update student profile error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while saving profile",
      error: error.message,
    });
  }
};

module.exports = {
  getStudentProfile,
  updateStudentProfile,
};