const CompetitionApplication = require("../models/CompetitionApplication");
const Competition = require("../models/Competition");

// ================================
// APPLY FOR COMPETITION
// ================================
const applyForCompetition = async (req, res) => {
  try {
    const { competitionId, coverLetter, resume } = req.body;

    const studentId = req.user.userId;

    // Check competition
   const competition = await Competition.findOne({
  id: competitionId,
});

    if (!competition) {
      return res.status(404).json({
        success: false,
        message: "Competition not found",
      });
    }

    // Check if already applied
    const alreadyApplied =
      await CompetitionApplication.findOne({
        competitionId,
        studentId,
      });

    if (alreadyApplied) {
      return res.status(400).json({
        success: false,
        message:
          "You have already applied for this competition",
      });
    }

    // Create application
    const application =
      await CompetitionApplication.create({
        competitionId,
        studentId,
        coverLetter: coverLetter || "",
        resume: resume || "",
      });

    res.status(201).json({
      success: true,
      message:
        "Competition application submitted successfully",
      application,
    });
  } catch (error) {
    console.error(
      "Competition application error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to submit competition application",
    });
  }
};


// ================================
// GET MY COMPETITION APPLICATIONS
// ================================
const getMyCompetitionApplications = async (
  req,
  res
) => {
  try {
    const applications =
      await CompetitionApplication.find({
        studentId: req.user.userId,
      })
        .populate("competitionId")
        .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      applications,
    });
  } catch (error) {
    console.error(
      "Get competition applications error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch competition applications",
    });
  }
};


module.exports = {
  applyForCompetition,
  getMyCompetitionApplications,
};