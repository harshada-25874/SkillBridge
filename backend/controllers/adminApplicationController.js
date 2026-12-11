const JobApplication = require("../models/JobApplication");
const InternshipApplication = require("../models/InternshipApplication");
const Notification = require("../models/Notification");


// ========================================
// GET ALL APPLICATIONS WITH FILTERS
// ========================================

const getAllApplications = async (req, res) => {
  try {
    const {
      status,
      type,
      search
    } = req.query;

    let jobApplications = [];
    let internshipApplications = [];


    // ========================================
    // JOB APPLICATIONS
    // ========================================

    if (!type || type === "job") {
      jobApplications =
        await JobApplication.find(
          status ? { status } : {}
        )
          .populate(
            "studentId",
            "name email"
          )
          .populate(
            "jobId",
            "title company location country workMode"
          )
          .sort({ createdAt: -1 });
    }


    // ========================================
    // INTERNSHIP APPLICATIONS
    // ========================================

    if (!type || type === "internship") {
      internshipApplications =
        await InternshipApplication.find(
          status ? { status } : {}
        )
          .populate(
            "studentId",
            "name email"
          )
          .populate(
            "internshipId",
            "title company location country workMode duration stipend"
          )
          .sort({ createdAt: -1 });
    }


    // ========================================
    // SEARCH FILTER
    // ========================================

    if (search) {
      const searchText =
        search.toLowerCase();


      // JOB SEARCH

      jobApplications =
        jobApplications.filter(
          (application) => {
            const studentName =
              application.studentId?.name?.toLowerCase() ||
              "";

            const studentEmail =
              application.studentId?.email?.toLowerCase() ||
              "";

            const jobTitle =
              application.jobId?.title?.toLowerCase() ||
              "";

            const company =
              application.jobId?.company?.toLowerCase() ||
              "";

            return (
              studentName.includes(searchText) ||
              studentEmail.includes(searchText) ||
              jobTitle.includes(searchText) ||
              company.includes(searchText)
            );
          }
        );


      // INTERNSHIP SEARCH

      internshipApplications =
        internshipApplications.filter(
          (application) => {
            const studentName =
              application.studentId?.name?.toLowerCase() ||
              "";

            const studentEmail =
              application.studentId?.email?.toLowerCase() ||
              "";

            const internshipTitle =
              application.internshipId?.title?.toLowerCase() ||
              "";

            const company =
              application.internshipId?.company?.toLowerCase() ||
              "";

            return (
              studentName.includes(searchText) ||
              studentEmail.includes(searchText) ||
              internshipTitle.includes(searchText) ||
              company.includes(searchText)
            );
          }
        );
    }


    // ========================================
    // RESPONSE
    // ========================================

    res.status(200).json({
      success: true,

      filters: {
        status: status || "All",
        type: type || "all",
        search: search || ""
      },

      statistics: {
        totalJobApplications:
          jobApplications.length,

        totalInternshipApplications:
          internshipApplications.length,

        totalApplications:
          jobApplications.length +
          internshipApplications.length
      },

      jobApplications,

      internshipApplications
    });

  } catch (error) {
    console.error(
      "Admin application filter error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while filtering applications"
    });
  }
};


// ========================================
// GET ALL JOB APPLICATIONS
// ========================================

const getAllJobApplications = async (
  req,
  res
) => {
  try {
    const {
      status,
      search
    } = req.query;

    const query = {};

    if (status) {
      query.status = status;
    }

    let applications =
      await JobApplication.find(query)
        .populate(
          "studentId",
          "name email"
        )
        .populate(
          "jobId",
          "title company location country workMode"
        )
        .sort({ createdAt: -1 });


    // ========================================
    // SEARCH
    // ========================================

    if (search) {
      const searchText =
        search.toLowerCase();

      applications =
        applications.filter(
          (application) => {
            const studentName =
              application.studentId?.name?.toLowerCase() ||
              "";

            const studentEmail =
              application.studentId?.email?.toLowerCase() ||
              "";

            const jobTitle =
              application.jobId?.title?.toLowerCase() ||
              "";

            const company =
              application.jobId?.company?.toLowerCase() ||
              "";

            return (
              studentName.includes(searchText) ||
              studentEmail.includes(searchText) ||
              jobTitle.includes(searchText) ||
              company.includes(searchText)
            );
          }
        );
    }


    // ========================================
    // RESPONSE
    // ========================================

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error(
      "Admin job application filter error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while filtering job applications"
    });
  }
};


// ========================================
// GET ALL INTERNSHIP APPLICATIONS
// ========================================

const getAllInternshipApplications = async (
  req,
  res
) => {
  try {
    const {
      status,
      search
    } = req.query;

    const query = {};

    if (status) {
      query.status = status;
    }

    let applications =
      await InternshipApplication.find(query)
        .populate(
          "studentId",
          "name email"
        )
        .populate(
          "internshipId",
          "title company location country workMode duration stipend"
        )
        .sort({ createdAt: -1 });


    // ========================================
    // SEARCH
    // ========================================

    if (search) {
      const searchText =
        search.toLowerCase();

      applications =
        applications.filter(
          (application) => {
            const studentName =
              application.studentId?.name?.toLowerCase() ||
              "";

            const studentEmail =
              application.studentId?.email?.toLowerCase() ||
              "";

            const internshipTitle =
              application.internshipId?.title?.toLowerCase() ||
              "";

            const company =
              application.internshipId?.company?.toLowerCase() ||
              "";

            return (
              studentName.includes(searchText) ||
              studentEmail.includes(searchText) ||
              internshipTitle.includes(searchText) ||
              company.includes(searchText)
            );
          }
        );
    }


    // ========================================
    // RESPONSE
    // ========================================

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error(
      "Admin internship application filter error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while filtering internship applications"
    });
  }
};


// ========================================
// UPDATE JOB APPLICATION STATUS
// ========================================

const updateJobApplicationStatus = async (
  req,
  res
) => {
  try {
    const { id } = req.params;
    const { status } = req.body;


    // ========================================
    // ALLOWED STATUSES
    // ========================================

    const allowedStatuses = [
      "Applied",
      "Under Review",
      "Shortlisted",
      "Rejected",
      "Selected"
    ];


    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status"
      });
    }


    // ========================================
    // FIND APPLICATION
    // ========================================

    const application =
      await JobApplication.findById(id)
        .populate(
          "studentId",
          "name email"
        )
        .populate(
          "jobId",
          "title company"
        );


    if (!application) {
      return res.status(404).json({
        success: false,
        message:
          "Job application not found"
      });
    }


    // ========================================
    // UPDATE STATUS
    // ========================================

    application.status = status;

    await application.save();


    // ========================================
    // CREATE NOTIFICATION
    // ========================================

    await Notification.create({
      userId: application.studentId._id,

      title: "Job Application Update",

      message:
        `Your application for ${application.jobId.title} at ${application.jobId.company} is now ${status}.`,

      type: "application",

      relatedId: application._id
    });


    // ========================================
    // RESPONSE
    // ========================================

    res.status(200).json({
      success: true,

      message:
        "Job application status updated successfully",

      application
    });

  } catch (error) {
    console.error(
      "Admin job application status update error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while updating job application status"
    });
  }
};


// ========================================
// UPDATE INTERNSHIP APPLICATION STATUS
// ========================================

const updateInternshipApplicationStatus = async (
  req,
  res
) => {
  try {
    const { id } = req.params;
    const { status } = req.body;


    // ========================================
    // ALLOWED STATUSES
    // ========================================

    const allowedStatuses = [
      "Applied",
      "Under Review",
      "Shortlisted",
      "Rejected",
      "Selected"
    ];


    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status"
      });
    }


    // ========================================
    // FIND APPLICATION
    // ========================================

    const application =
      await InternshipApplication.findById(id)
        .populate(
          "studentId",
          "name email"
        )
        .populate(
          "internshipId",
          "title company"
        );


    if (!application) {
      return res.status(404).json({
        success: false,
        message:
          "Internship application not found"
      });
    }


    // ========================================
    // UPDATE STATUS
    // ========================================

    application.status = status;

    await application.save();


    // ========================================
    // CREATE NOTIFICATION
    // ========================================

    await Notification.create({
      userId: application.studentId._id,

      title: "Internship Application Update",

      message:
        `Your application for ${application.internshipId.title} at ${application.internshipId.company} is now ${status}.`,

      type: "application",

      relatedId: application._id
    });


    // ========================================
    // RESPONSE
    // ========================================

    res.status(200).json({
      success: true,

      message:
        "Internship application status updated successfully",

      application
    });

  } catch (error) {
    console.error(
      "Admin internship application status update error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while updating internship application status"
    });
  }
};


// ========================================
// EXPORT CONTROLLERS
// ========================================

module.exports = {
  getAllApplications,
  getAllJobApplications,
  getAllInternshipApplications,
  updateJobApplicationStatus,
  updateInternshipApplicationStatus
};