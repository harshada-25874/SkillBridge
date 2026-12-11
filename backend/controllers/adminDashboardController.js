const User = require("../models/User");
const Job = require("../models/Job");
const Internship = require("../models/Internship");
const JobApplication = require("../models/JobApplication");
const InternshipApplication = require("../models/InternshipApplication");


// Get Admin Dashboard
const getAdminDashboard = async (req, res) => {
  try {
    // Count users by role
    const totalStudents = await User.countDocuments({
      role: "student"
    });

    const totalCompanies = await User.countDocuments({
      role: "company"
    });

    // Count jobs
    const totalJobs = await Job.countDocuments();

    // Count internships
    const totalInternships =
      await Internship.countDocuments();

    // Count job applications
    const totalJobApplications =
      await JobApplication.countDocuments();

    // Count internship applications
    const totalInternshipApplications =
      await InternshipApplication.countDocuments();

    // Total applications
    const totalApplications =
      totalJobApplications +
      totalInternshipApplications;


    // Recent students
    const recentStudents = await User.find({
      role: "student"
    })
      .select("-password -resetPasswordToken -resetPasswordExpires")
      .sort({ createdAt: -1 })
      .limit(5);


    // Recent companies
    const recentCompanies = await User.find({
      role: "company"
    })
      .select("-password -resetPasswordToken -resetPasswordExpires")
      .sort({ createdAt: -1 })
      .limit(5);


    // Recent jobs
    const recentJobs = await Job.find()
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 })
      .limit(5);


    // Recent internships
    const recentInternships =
      await Internship.find()
        .populate("postedBy", "name email")
        .sort({ createdAt: -1 })
        .limit(5);


    res.status(200).json({
      success: true,

      statistics: {
        totalStudents,
        totalCompanies,
        totalJobs,
        totalInternships,
        totalJobApplications,
        totalInternshipApplications,
        totalApplications
      },

      recentStudents,

      recentCompanies,

      recentJobs,

      recentInternships
    });

  } catch (error) {
    console.error(
      "Admin dashboard error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching admin dashboard"
    });
  }
};


module.exports = {
  getAdminDashboard
};