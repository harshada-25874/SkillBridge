const express = require("express");
const Competition = require("../models/Competition");

const router = express.Router();

// GET all competitions
router.get("/", async (req, res) => {
  try {
    const competitions = await Competition.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      competitions,
    });
  } catch (error) {
    console.error("Competition fetch error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch competitions",
    });
  }
});

module.exports = router;