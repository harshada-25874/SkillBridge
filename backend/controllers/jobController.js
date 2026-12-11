const Job = require("../models/Job");

// Create Job
const createJob = async (req, res) => {
  try {
    const {
      title,
      company,
      description,
      location,
      country,
      workMode,
      experience,
      salary,
      skills
    } = req.body;

    if (
      !title ||
      !company ||
      !description ||
      !location ||
      !country ||
      !workMode ||
      !experience
    ) {
      return res.status(400).json({
        success: false,
        message: "Required job fields are missing"
      });
    }

    const job = await Job.create({
      title,
      company,
      description,
      location,
      country,
      workMode,
      experience,
      salary: salary || "Not disclosed",
      skills: skills || [],
      postedBy: req.user.userId
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job
    });
  } catch (error) {
    console.error("Create job error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while creating job"
    });
  }
};


// Get All Jobs
const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs
    });
  } catch (error) {
    console.error("Get jobs error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching jobs"
    });
  }
};


// Get Single Job
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    res.status(200).json({
      success: true,
      job
    });
  } catch (error) {
    console.error("Get job error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching job"
    });
  }
};


// Update Job
const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    if (job.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You can update only your own job"
      });
    }

    const {
      title,
      company,
      description,
      location,
      country,
      workMode,
      experience,
      salary,
      skills
    } = req.body;

    job.title = title ?? job.title;
    job.company = company ?? job.company;
    job.description = description ?? job.description;
    job.location = location ?? job.location;
    job.country = country ?? job.country;
    job.workMode = workMode ?? job.workMode;
    job.experience = experience ?? job.experience;
    job.salary = salary ?? job.salary;
    job.skills = skills ?? job.skills;

    await job.save();

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job
    });
  } catch (error) {
    console.error("Update job error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while updating job"
    });
  }
};


// Delete Job
const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found"
      });
    }

    if (job.postedBy.toString() !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You can delete only your own job"
      });
    }

    await job.deleteOne();

    res.status(200).json({
      success: true,
      message: "Job deleted successfully"
    });
  } catch (error) {
    console.error("Delete job error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while deleting job"
    });
  }
};


module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
};