const JobApplication = require("../models/JobApplication");
const InternshipApplication = require("../models/InternshipApplication");
const SavedJob = require("../models/SavedJob");
const Notification = require("../models/Notification");
const StudentProfile = require("../models/StudentProfile");

// Calculate profile completion
const calculateProfileCompletion = (profile) => {
  if (!profile) {
    return 0;
  }

  const fields = [
    "name",
    "email",
    "college",
    "phone",
    "degree",
    "branch",
    "graduationYear",
    "cgpa",
    "skills",
    "languages",
    "projects",
    "certifications",
    "achievements",
    "github",
    "linkedin",
    "resume"
  ];

  let completedFields = 0;

  fields.forEach((field) => {
    const value = profile[field];

    if (Array.isArray(value)) {
      if (value.length > 0) {
        completedFields++;
      }
    } else if (
      value !== undefined &&
      value !== null &&
      String(value).trim() !== ""
    ) {
      completedFields++;
    }
  });

  return Math.round(
    (completedFields / fields.length) * 100
  );
};


// Get Student Dashboard
const getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user.userId;

    // Find student profile
    const profile = await StudentProfile.findOne({
      userId: studentId
    });

    // Get applications
    const jobApplications =
      await JobApplication.find({
        studentId
      })
        .populate(
          "jobId",
          "title company location country workMode salary"
        )
        .sort({ createdAt: -1 });

    const internshipApplications =
      await InternshipApplication.find({
        studentId
      })
        .populate(
          "internshipId",
          "title company location country workMode stipend duration"
        )
        .sort({ createdAt: -1 });

    // Saved jobs count
    const savedJobsCount =
      await SavedJob.countDocuments({
        studentId
      });

    // Unread notifications count
    const unreadNotificationsCount =
      await Notification.countDocuments({
        userId: studentId,
        isRead: false
      });

    // Profile completion
    const profileCompletion =
      calculateProfileCompletion(profile);

    res.status(200).json({
      success: true,

    statistics: {
  totalAppliedJobs:
    jobApplications.length,

  totalAppliedInternships:
    internshipApplications.length,

  totalSavedJobs:
    savedJobsCount,

  unreadNotifications:
    unreadNotificationsCount,

  profileCompletion:
    profileCompletion,

  shortlistedApplications:
    jobApplications.filter(
      (application) =>
        application.status === "Shortlisted"
    ).length +
    internshipApplications.filter(
      (application) =>
        application.status === "Shortlisted"
    ).length
},
      profile: profile
        ? {
            name: profile.name,
            email: profile.email,
            college: profile.college,
            degree: profile.degree,
            branch: profile.branch,
            graduationYear:
              profile.graduationYear,
            cgpa: profile.cgpa,
            skills: profile.skills,
            photo: profile.photo
          }
        : null,

      recentJobApplications:
        jobApplications.slice(0, 5),

      recentInternshipApplications:
        internshipApplications.slice(0, 5)
    });

  } catch (error) {
    console.error(
      "Student dashboard error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching student dashboard"
    });
  }
};

module.exports = {
  getStudentDashboard
};