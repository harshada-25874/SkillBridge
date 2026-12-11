const SavedJob = require("../models/SavedJob");
const Job = require("../models/Job");

// Save Job
const saveJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({
        success: false,
        message: "Job ID is required"
      });
    }

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    const existingSavedJob = await SavedJob.findOne({
      studentId: req.user.userId,
      jobId
    });

    if (existingSavedJob) {
      return res.status(409).json({
        success: false,
        message: "Job already saved"
      });
    }

    const savedJob = await SavedJob.create({
      studentId: req.user.userId,
      jobId
    });

    res.status(201).json({
      success: true,
      message: "Job saved successfully",
      savedJob
    });
  } catch (error) {
    console.error("Save job error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while saving job"
    });
  }
};


// Remove Saved Job
const removeSavedJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const savedJob = await SavedJob.findOneAndDelete({
      studentId: req.user.userId,
      jobId
    });

    if (!savedJob) {
      return res.status(404).json({
        success: false,
        message: "Saved job not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Job removed from saved jobs"
    });
  } catch (error) {
    console.error(
      "Remove saved job error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while removing saved job"
    });
  }
};


// Get Saved Jobs
const getSavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({
      studentId: req.user.userId
    })
      .populate("jobId")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: savedJobs.length,
      savedJobs
    });
  } catch (error) {
    console.error(
      "Get saved jobs error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching saved jobs"
    });
  }
};


// Check whether a job is saved
const checkSavedJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const savedJob = await SavedJob.findOne({
      studentId: req.user.userId,
      jobId
    });

    res.status(200).json({
      success: true,
      saved: !!savedJob
    });
  } catch (error) {
    console.error(
      "Check saved job error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while checking saved job"
    });
  }
};


module.exports = {
  saveJob,
  removeSavedJob,
  getSavedJobs,
  checkSavedJob
};