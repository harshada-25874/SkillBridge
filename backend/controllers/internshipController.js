const Internship = require("../models/Internship");

// Create Internship
const createInternship = async (req, res) => {
  try {
    const {
      title,
      company,
      description,
      location,
      country,
      workMode,
      duration,
      stipend,
      skills,
      responsibilities
    } = req.body;

    if (
      !title ||
      !company ||
      !description ||
      !location ||
      !country ||
      !workMode ||
      !duration
    ) {
      return res.status(400).json({
        success: false,
        message: "Required internship fields are missing"
      });
    }

    const internship = await Internship.create({
      title,
      company,
      description,
      location,
      country,
      workMode,
      duration,
      stipend: stipend || "Unpaid",
      skills: skills || [],
      responsibilities: responsibilities || [],
      postedBy: req.user.userId
    });

    res.status(201).json({
      success: true,
      message: "Internship created successfully",
      internship
    });
  } catch (error) {
    console.error("Create internship error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while creating internship"
    });
  }
};


// Get All Internships
const getAllInternships = async (req, res) => {
  try {
    const internships = await Internship.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: internships.length,
      internships
    });
  } catch (error) {
    console.error("Get internships error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching internships"
    });
  }
};


// Get Single Internship
const getInternshipById = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    res.status(200).json({
      success: true,
      internship
    });
  } catch (error) {
    console.error("Get internship error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching internship"
    });
  }
};


// Update Internship
const updateInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    if (
      internship.postedBy.toString() !== req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message: "You can update only your own internship"
      });
    }

    const {
      title,
      company,
      description,
      location,
      country,
      workMode,
      duration,
      stipend,
      skills,
      responsibilities
    } = req.body;

    internship.title = title ?? internship.title;
    internship.company = company ?? internship.company;
    internship.description = description ?? internship.description;
    internship.location = location ?? internship.location;
    internship.country = country ?? internship.country;
    internship.workMode = workMode ?? internship.workMode;
    internship.duration = duration ?? internship.duration;
    internship.stipend = stipend ?? internship.stipend;
    internship.skills = skills ?? internship.skills;
    internship.responsibilities =
      responsibilities ?? internship.responsibilities;

    await internship.save();

    res.status(200).json({
      success: true,
      message: "Internship updated successfully",
      internship
    });
  } catch (error) {
    console.error("Update internship error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while updating internship"
    });
  }
};


// Delete Internship
const deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found"
      });
    }

    if (
      internship.postedBy.toString() !== req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message: "You can delete only your own internship"
      });
    }

    await internship.deleteOne();

    res.status(200).json({
      success: true,
      message: "Internship deleted successfully"
    });
  } catch (error) {
    console.error("Delete internship error:", error);

    res.status(500).json({
      success: false,
      message: "Server error while deleting internship"
    });
  }
};


module.exports = {
  createInternship,
  getAllInternships,
  getInternshipById,
  updateInternship,
  deleteInternship
};