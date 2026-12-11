const User = require("../models/User");
const Job = require("../models/Job");
const Internship = require("../models/Internship");
const JobApplication = require("../models/JobApplication");
const InternshipApplication = require("../models/InternshipApplication");


// ================================
// GET ALL USERS
// ================================

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select(
        "-password -resetPasswordToken -resetPasswordExpires"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    console.error("Get all users error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching users"
    });
  }
};


// ================================
// GET ALL STUDENTS
// ================================

const getAllStudents = async (req, res) => {
  try {
    const students = await User.find({
      role: "student"
    })
      .select(
        "-password -resetPasswordToken -resetPasswordExpires"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: students.length,
      students
    });

  } catch (error) {
    console.error(
      "Get all students error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching students"
    });
  }
};


// ================================
// GET ALL COMPANIES
// ================================

const getAllCompanies = async (req, res) => {
  try {
    const companies = await User.find({
      role: "company"
    })
      .select(
        "-password -resetPasswordToken -resetPasswordExpires"
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: companies.length,
      companies
    });

  } catch (error) {
    console.error(
      "Get all companies error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching companies"
    });
  }
};



const updateCompanyStatusAdmin = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Approved",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid company status"
      });
    }

    const company = await User.findOne({
      _id: req.params.id,
      role: "company"
    });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found"
      });
    }

    company.companyStatus = status;

    await company.save();

    res.status(200).json({
      success: true,
      message: "Company status updated successfully",
      company
    });
  } catch (error) {
    console.error(
      "Update company status admin error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Server error while updating company status"
    });
  }
};


// ================================
// DELETE USER
// ================================

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent admin from deleting itself
    if (id === req.user.userId) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own admin account"
      });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });

  } catch (error) {
    console.error(
      "Delete user error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while deleting user"
    });
  }
};

// ================================
// GET ALL JOBS
// ================================

const getAllJobsAdmin = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate(
        "postedBy",
        "name email"
      )
      .sort({ createdAt: -1 });

    const jobsWithApplications = await Promise.all(
      jobs.map(async (job) => {
        const applicationCount =
          await JobApplication.countDocuments({
            jobId: job._id
          });

        return {
          ...job.toObject(),
          applicationCount
        };
      })
    );

    res.status(200).json({
      success: true,
      count: jobsWithApplications.length,
      jobs: jobsWithApplications
    });

  } catch (error) {
    console.error(
      "Get all admin jobs error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching jobs"
    });
  }
};

// ================================
// DELETE JOB
// ================================

const deleteJobAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    await Job.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Job deleted successfully"
    });

  } catch (error) {
    console.error(
      "Admin delete job error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while deleting job"
    });
  }
};

// ================================
// GET ALL INTERNSHIPS
// ================================

const getAllInternshipsAdmin = async (
  req,
  res
) => {
  try {
    const internships =
      await Internship.find()
        .populate(
          "postedBy",
          "name email"
        )
        .sort({ createdAt: -1 });

    const internshipsWithApplications =
      await Promise.all(
        internships.map(async (internship) => {
          const applicationCount =
            await InternshipApplication.countDocuments({
              internshipId: internship._id
            });

          return {
            ...internship.toObject(),
            applicationCount
          };
        })
      );

    res.status(200).json({
      success: true,
      count: internshipsWithApplications.length,
      internships: internshipsWithApplications
    });

  } catch (error) {
    console.error(
      "Get all admin internships error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching internships"
    });
  }
};

// ================================
// DELETE INTERNSHIP
// ================================

const deleteInternshipAdmin = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const internship =
      await Internship.findById(id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    await Internship.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message:
        "Internship deleted successfully"
    });

  } catch (error) {
    console.error(
      "Admin delete internship error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while deleting internship"
    });
  }
};


module.exports = {
  getAllUsers,
  getAllStudents,
  getAllCompanies,
  deleteUser,
  getAllJobsAdmin,
  deleteJobAdmin,
  getAllInternshipsAdmin,
  deleteInternshipAdmin,
  updateCompanyStatusAdmin
};