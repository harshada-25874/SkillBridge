const InternshipApplication =
  require("../models/InternshipApplication");

const Internship =
  require("../models/Internship");

const Notification =
  require("../models/Notification");

const User =
  require("../models/User");

  const StudentProfile =
  require("../models/StudentProfile");


// =========================================================
// STUDENT APPLIES FOR INTERNSHIP
// =========================================================

const applyForInternship = async (req, res) => {
  try {
    const {
      internshipId,
      coverLetter,
      resume
    } = req.body;

    // Check internship ID
    if (!internshipId) {
      return res.status(400).json({
        success: false,
        message: "Internship ID is required"
      });
    }

    // Check internship exists
    const internship =
      await Internship.findById(internshipId);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    // Check logged-in student exists
    const student =
      await User.findById(req.user.userId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student account not found"
      });
    }

    // Make sure user is actually a student
    if (student.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Only students can apply for internships"
      });
    }

    // Check duplicate application
    const existingApplication =
      await InternshipApplication.findOne({
        internshipId,
        studentId: req.user.userId
      });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message:
          "You have already applied for this internship"
      });
    }

    // Create application
    const application =
      await InternshipApplication.create({
        internshipId,
        studentId: req.user.userId,
        coverLetter: coverLetter || "",
        resume: resume || "",
        status: "Applied"
      });

      console.log("INTERNSHIP APPLICATION CREATED:", application);

    res.status(201).json({
      success: true,
      message:
        "Internship application submitted successfully",
      application
    });

  } catch (error) {
    console.error(
      "Apply internship error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while applying for internship"
    });
  }
};


// =========================================================
// GET STUDENT'S APPLICATIONS
// =========================================================

const getMyInternshipApplications = async (
  req,
  res
) => {
  try {
    const applications =
      await InternshipApplication.find({
        studentId: req.user.userId
      })
        .populate("internshipId")
        .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error(
      "Get student internship applications error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching applications"
    });
  }
};


// =========================================================
// COMPANY APPLICATIONS
// =========================================================


const getCompanyInternshipApplications = async (
  req,
  res
) => {
  try {
    const companyId = req.user.userId;
    console.log("COMPANY ID:", companyId);

    // Find internships posted by this company
    const internships =
      await Internship.find({
        postedBy: companyId
      }).select("_id");

    const internshipIds =
      internships.map(
        (internship) => internship._id
      );

      console.log("COMPANY INTERNSHIP IDS:", internshipIds);

    // Find applications for those internships
    const applications =
      await InternshipApplication.find({
        internshipId: {
          $in: internshipIds
        }
      })

        .populate(
          "internshipId",
          "title company location country workMode duration stipend"
        )
        .populate(
          "studentId",
          "name email"
        )
        .sort({
          createdAt: -1
        });

        console.log(
  "COMPANY INTERNSHIP APPLICATIONS:",
  applications
);

    // Get student profiles
    const studentIds =
      applications
        .map(
          (application) =>
            application.studentId?._id
        )
        .filter(Boolean);

    const profiles =
      await StudentProfile.find({
        userId: {
          $in: studentIds
        }
      }).select(
        "userId name email phone college degree branch graduationYear cgpa skills languages"
      );

    // Create profile lookup
    const profileMap =
      new Map();

    profiles.forEach((profile) => {
      profileMap.set(
        String(profile.userId),
        profile
      );
    });

    // Add profile to each application
    const applicationsWithProfile =
      applications.map(
        (application) => {
          const studentId =
            application.studentId?._id;

          const profile = studentId
            ? profileMap.get(
                String(studentId)
              )
            : null;

          return {
            ...application.toObject(),

            studentProfile:
              profile || null
          };
        }
      );

    res.status(200).json({
      success: true,
      count:
        applicationsWithProfile.length,
      applications:
        applicationsWithProfile
    });

  } catch (error) {
    console.error(
      "Get company internship applications error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching company internship applications"
    });
  }
};

// =========================================================
// UPDATE INTERNSHIP APPLICATION STATUS
// =========================================================

const updateInternshipApplicationStatus = async (
  req,
  res
) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Applied",
      "Under Review",
      "Shortlisted",
      "Rejected",
      "Selected"
    ];

    // Validate status
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status"
      });
    }

    // Find application
    const application =
      await InternshipApplication.findById(
        req.params.id
      )
        .populate("internshipId")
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

    // Make sure internship exists
    if (!application.internshipId) {
      return res.status(400).json({
        success: false,
        message: "Internship associated with application not found"
      });
    }

    // Make sure current user is the company
    if (
      application.internshipId.postedBy.toString() !==
      req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    const oldStatus = application.status;

    application.status = status;

    await application.save();


    // =====================================================
    // CREATE NOTIFICATION
    // =====================================================

    if (oldStatus !== status) {

      // Student reference is missing
      if (!application.studentId) {
        console.error(
          "Cannot create notification: studentId is null"
        );

        return res.status(400).json({
          success: false,
          message:
            "Application has no valid student associated with it. Please create a new application using a valid student account."
        });
      }

      await Notification.create({
        userId: application.studentId._id,
        title: "Internship Application Update",
        message:
          `Your application for ${application.internshipId.title} at ${application.internshipId.company} is now ${status}.`,
        type: "application",
        relatedId: application._id
      });
    }


    res.status(200).json({
      success: true,
      message:
        "Internship application status updated successfully",
      application
    });

  } catch (error) {
    console.error(
      "Update internship application status error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while updating application status"
    });
  }
};



// =========================================================
// ADMIN UPDATE INTERNSHIP APPLICATION STATUS
// =========================================================

const updateInternshipApplicationStatusAdmin = async (
  req,
  res
) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "Applied",
      "Under Review",
      "Shortlisted",
      "Rejected",
      "Selected"
    ];

    // Validate status
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application status"
      });
    }

    // Find application
    const application =
      await InternshipApplication.findById(
        req.params.id
      )
        .populate(
          "internshipId",
          "title company"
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

    const oldStatus = application.status;

    // Update status
    application.status = status;

    await application.save();

    // Create notification only when status changes
    if (oldStatus !== status) {
      if (application.studentId) {
        await Notification.create({
          userId: application.studentId._id,
          title: "Internship Application Update",
          message:
            `Your application for ${application.internshipId.title} at ${application.internshipId.company} is now ${status}.`,
          type: "application",
          relatedId: application._id
        });
      }
    }

    res.status(200).json({
      success: true,
      message:
        "Internship application status updated successfully",
      application
    });

  } catch (error) {
    console.error(
      "Admin update internship application status error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while updating application status"
    });
  }
};



// =========================================================
// ADMIN VIEWS ALL INTERNSHIP APPLICATIONS
// =========================================================

const getAllInternshipApplicationsAdmin = async (
  req,
  res
) => {
  try {
    const applications =
      await InternshipApplication.find()
        .populate(
          "internshipId",
          "title company location country workMode duration stipend"
        )
        .populate(
          "studentId",
          "name email"
        )
        .sort({
          createdAt: -1
        });

    res.status(200).json({
      success: true,
      count: applications.length,
      applications
    });

  } catch (error) {
    console.error(
      "Get all internship applications admin error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching internship applications"
    });
  }
};
module.exports = {
  applyForInternship,
  getMyInternshipApplications,
  getCompanyInternshipApplications,
  updateInternshipApplicationStatus,
  updateInternshipApplicationStatusAdmin,
  getAllInternshipApplicationsAdmin
};