const Interview = require("../models/Interview");

const createInterview = async (req, res) => {
  try {
    const {
      studentId,
      applicationId,
      position,
      date,
      time,
      mode,
      meetingLink,
    } = req.body;

    if (
      !studentId ||
      !applicationId ||
      !position ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        success: false,
        message: "Required interview fields are missing",
      });
    }

    const interview = await Interview.create({
      companyId: req.user.userId,
      studentId,
      applicationId,
      position,
      date,
      time,
      mode: mode || "Online",
      meetingLink: meetingLink || "",
      status: "Scheduled",
    });

    const populatedInterview =
      await Interview.findById(interview._id)
        .populate("studentId", "name email");

    res.status(201).json({
      success: true,
      message: "Interview scheduled successfully",
      interview: populatedInterview,
    });
  } catch (error) {
    console.error(
      "Create interview error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while scheduling interview",
    });
  }
};

const getCompanyInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      companyId: req.user.userId,
    })
      .populate("studentId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: interviews.length,
      interviews,
    });
  } catch (error) {
    console.error(
      "Get company interviews error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching interviews",
    });
  }
};

const getStudentInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      studentId: req.user.userId,
    })
      .populate("companyId", "name")
      .sort({ date: 1, time: 1 });

    res.status(200).json({
      success: true,
      count: interviews.length,
      interviews,
    });
  } catch (error) {
    console.error(
      "Get student interviews error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while fetching student interviews",
    });
  }
};

const updateInterview = async (req, res) => {
  try {
    const interview =
      await Interview.findById(req.params.id);

    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    if (
      interview.companyId.toString() !==
      req.user.userId
    ) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    const {
      date,
      time,
      mode,
      meetingLink,
      status,
    } = req.body;

    interview.date =
      date ?? interview.date;

    interview.time =
      time ?? interview.time;

    interview.mode =
      mode ?? interview.mode;

    interview.meetingLink =
      meetingLink ?? interview.meetingLink;

    interview.status =
      status ?? interview.status;

    await interview.save();

    res.status(200).json({
      success: true,
      message: "Interview updated successfully",
      interview,
    });
  } catch (error) {
    console.error(
      "Update interview error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Server error while updating interview",
    });
  }
};

module.exports = {
  createInterview,
  getCompanyInterviews,
  getStudentInterviews,
  updateInterview,
};