const Job = require("../models/Job");
const Internship = require("../models/Internship");
const JobApplication = require("../models/JobApplication");
const InternshipApplication = require("../models/InternshipApplication");

const getCompanyDashboard = async (req, res) => {
  try {
    const companyId = req.user.userId;

    // Get company's jobs
    const jobs = await Job.find({
      postedBy: companyId
    }).sort({ createdAt: -1 });

    // Get company's internships
    const internships = await Internship.find({
      postedBy: companyId
    }).sort({ createdAt: -1 });

    const jobIds = jobs.map((job) => job._id);

    const internshipIds = internships.map(
      (internship) => internship._id
    );

    // Get job applications
    const jobApplications = await JobApplication.find({
      jobId: { $in: jobIds }
    })
      .populate("jobId", "title company")
      .populate("studentId", "name email")
      .sort({ createdAt: -1 });

    // Get internship applications
    const internshipApplications =
      await InternshipApplication.find({
        internshipId: { $in: internshipIds }
      })
        .populate(
          "internshipId",
          "title company"
        )
        .populate("studentId", "name email")
        .sort({ createdAt: -1 });

    // ========================================
    // COUNT APPLICANTS FOR EACH JOB
    // ========================================

    const jobsWithApplicants = jobs.map((job) => {
      const applicantCount = jobApplications.filter(
        (application) =>
          application.jobId?._id?.toString() ===
          job._id.toString()
      ).length;

      return {
        ...job.toObject(),
        applicants: applicantCount
      };
    });

    // ========================================
    // COUNT APPLICANTS FOR EACH INTERNSHIP
    // ========================================

    const internshipsWithApplicants =
      internships.map((internship) => {
        const applicantCount =
          internshipApplications.filter(
            (application) =>
              application.internshipId?._id?.toString() ===
              internship._id.toString()
          ).length;

        return {
          ...internship.toObject(),
          applicants: applicantCount
        };
      });

    // ========================================
    // SEND RESPONSE
    // ========================================

    res.status(200).json({
      success: true,

      statistics: {
        totalJobs: jobs.length,
        totalInternships: internships.length,
        totalJobApplications:
          jobApplications.length,
        totalInternshipApplications:
          internshipApplications.length,
        totalApplications:
          jobApplications.length +
          internshipApplications.length
      },

      jobs: jobsWithApplicants,

      internships: internshipsWithApplicants,

      recentJobApplications:
        jobApplications.slice(0, 5),

      recentInternshipApplications:
        internshipApplications.slice(0, 5)
    });

  } catch (error) {
    console.error(
      "Company dashboard error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching company dashboard"
    });
  }
};

module.exports = {
  getCompanyDashboard
};