const express = require("express");
const SavedCompetition = require("../models/SavedCompetition");
const Competition = require("../models/Competition");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/* =========================================
   GET SAVED COMPETITIONS
========================================= */

router.get("/", authMiddleware, async (req, res) => {
  try {
    const savedCompetitions =
      await SavedCompetition.find({
        student: req.user.userId,
      })
        .populate("competition")
        .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      savedCompetitions,
    });
  } catch (error) {
    console.error(
      "Get saved competitions error:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to fetch saved competitions",
    });
  }
});

/* =========================================
   SAVE COMPETITION
========================================= */

router.post(
  "/:competitionId",
  authMiddleware,
  async (req, res) => {
    try {
      const { competitionId } = req.params;

      const competition =
        await Competition.findById(competitionId);

      if (!competition) {
        return res.status(404).json({
          success: false,
          message: "Competition not found",
        });
      }

      const alreadySaved =
        await SavedCompetition.findOne({
          student: req.user.userId,
          competition: competitionId,
        });

      if (alreadySaved) {
        return res.status(400).json({
          success: false,
          message: "Competition already saved",
        });
      }

      const savedCompetition =
        await SavedCompetition.create({
          student: req.user.userId,
          competition: competitionId,
        });

      res.status(201).json({
        success: true,
        message: "Competition saved successfully",
        savedCompetition,
      });
    } catch (error) {
      console.error(
        "Save competition error:",
        error
      );

      res.status(500).json({
        success: false,
        message: "Failed to save competition",
      });
    }
  }
);

/* =========================================
   REMOVE SAVED COMPETITION
========================================= */

router.delete(
  "/:competitionId",
  authMiddleware,
  async (req, res) => {
    try {
      const { competitionId } = req.params;

      const deleted =
        await SavedCompetition.findOneAndDelete({
          student: req.user.userId,
          competition: competitionId,
        });

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: "Saved competition not found",
        });
      }

      res.status(200).json({
        success: true,
        message:
          "Competition removed from saved",
      });
    } catch (error) {
      console.error(
        "Remove saved competition error:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to remove competition",
      });
    }
  }
);

module.exports = router;