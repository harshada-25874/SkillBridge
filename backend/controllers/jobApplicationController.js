const JobApplication = require("../models/JobApplication");
const Job = require("../models/Job");
const Notification = require("../models/Notification");
const StudentProfile = require("../models/StudentProfile");


// ========================================
// APPLY FOR JOB
// ========================================

const applyForJob = async (req, res) => {
  try {
    const studentId = req.user.userId;

    const {
      jobId,
      coverLetter,
      resume
    } = req.body;


    // ========================================
    // VALIDATE JOB ID
    // ========================================

    if (!jobId) {
      return res.status(400).json({
        success: false,
        message: "Job ID is required"
      });
    }


    // ========================================
    // CHECK JOB EXISTS
    // ========================================

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }


    // ========================================
    // CHECK DUPLICATE APPLICATION
    // ========================================

    const existingApplication =
      await JobApplication.findOne({
        jobId,
        studentId
      });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: "You have already applied for this job"
      });
    }


    // ========================================
    // CREATE APPLICATION
    // ========================================

    const application =
      await JobApplication.create({
        jobId,
        studentId,
        coverLetter: coverLetter || "",
        resume: resume || "",
        status: "Applied"
      });


    // ========================================
    // RESPONSE
    // ========================================

    const populatedApplication =
      await JobApplication.findById(
        application._id
      )
        .populate(
          "jobId",
          "title company location country workMode salary"
        )
        .populate(
          "studentId",
          "name email"
        );


    res.status(201).json({
      success: true,
      message: "Job application submitted successfully",
      application: populatedApplication
    });

  } catch (error) {
    console.error(
      "Apply for job error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while applying for job"
    });
  }
};


// ========================================
// GET MY APPLICATIONS
// ========================================

const getMyApplications = async (
  req,
  res
) => {
  try {
    const studentId = req.user.userId;

    const applications =
      await JobApplication.find({
        studentId
      })
        .populate(
          "jobId",
          "title company location country workMode salary"
        )
        .sort({ createdAt: -1 });


    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error(
      "Get my job applications error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching applications"
    });
  }
};


// ========================================
// GET COMPANY APPLICATIONS
// ========================================
// GET COMPANY APPLICATIONS
// GET COMPANY APPLICATIONS
const getCompanyApplications = async (req, res) => {
  try {
    const companyId = req.user.userId;

    // Find all jobs posted by this company
    const jobs = await Job.find({
      postedBy: companyId
    }).select("_id");

    const jobIds = jobs.map((job) => job._id);

    // Find applications for those jobs
    const applications = await JobApplication.find({
      jobId: {
        $in: jobIds
      }
    })
      .populate(
        "jobId",
        "title company location country workMode salary"
      )
      .populate(
        "studentId",
        "name email"
      )
      .sort({
        createdAt: -1
      });

    // Get student profile information
    const studentIds = applications
      .map((application) => application.studentId?._id)
      .filter(Boolean);

    const profiles = await StudentProfile.find({
      userId: {
        $in: studentIds
      }
    }).select(
      "userId name email phone college degree branch graduationYear cgpa skills languages"
    );

    // Create quick lookup
    const profileMap = new Map();

    profiles.forEach((profile) => {
      profileMap.set(
        String(profile.userId),
        profile
      );
    });

    // Add profile information to each application
    const applicationsWithProfile =
      applications.map((application) => {
        const studentId =
          application.studentId?._id;

        const profile = studentId
          ? profileMap.get(String(studentId))
          : null;

        return {
          ...application.toObject(),

          studentProfile: profile || null
        };
      });

    res.status(200).json({
      success: true,
      count: applicationsWithProfile.length,
      applications: applicationsWithProfile
    });

  } catch (error) {
    console.error(
      "Get company job applications error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching company job applications"
    });
  }
};

// ========================================
// UPDATE APPLICATION STATUS
// ========================================

const updateApplicationStatus = async (
  req,
  res
) => {
  try {
    const companyId = req.user.userId;

    const { id } = req.params;
    const { status } = req.body;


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


    const application =
      await JobApplication.findById(id)
        .populate(
          "jobId",
          "title company postedBy"
        )
        .populate(
          "studentId",
          "name email"
        );


    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }


    if (!application.jobId) {
      return res.status(404).json({
        success: false,
        message: "Job associated with application not found"
      });
    }


    if (
      application.jobId.postedBy.toString() !==
      companyId
    ) {
      return res.status(403).json({
        success: false,
        message:
          "You are not authorized to update this application"
      });
    }


    application.status = status;

    await application.save();


    await Notification.create({
      userId: application.studentId._id,
      title: "Job Application Update",
      message:
        `Your application for ${application.jobId.title} at ${application.jobId.company} is now ${status}.`,
      type: "application",
      relatedId: application._id
    });


    res.status(200).json({
      success: true,
      message:
        "Application status updated successfully",
      application
    });

  } catch (error) {
    console.error(
      "Update application status error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while updating application status"
    });
  }
};


module.exports = {
  applyForJob,
  getMyApplications,
  getCompanyApplications,
  updateApplicationStatus
};