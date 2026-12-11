const path = require("path");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentProfileRoutes = require("./routes/studentProfileRoutes");
const jobRoutes = require("./routes/jobRoutes");
const jobApplicationRoutes = require("./routes/jobApplicationRoutes");
const internshipRoutes = require("./routes/internshipRoutes");
const internshipApplicationRoutes = require("./routes/internshipApplicationRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const savedJobRoutes = require("./routes/savedJobRoutes");
const companyDashboardRoutes = require("./routes/companyDashboardRoutes");
const studentDashboardRoutes =require("./routes/studentDashboardRoutes");
const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const adminRoutes =require("./routes/adminRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const adminApplicationRoutes = require("./routes/adminApplicationRoutes");
const competitionRoutes = require("./routes/competitionRoutes");
const savedCompetitionRoutes = require("./routes/savedCompetitionRoutes");
const competitionApplicationRoutes = require("./routes/competitionApplicationRoutes");
const interviewRoutes = require(
  "./routes/interviewRoutes"
);


dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

// Middleware
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(cors());
app.use(express.json({ limit: "5mb" }));
app.use("/api/auth", authRoutes);
app.use("/api/student/profile", studentProfileRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", jobApplicationRoutes);
app.use("/api/internships", internshipRoutes);
app.use("/api/internship-applications",internshipApplicationRoutes);
app.use("/api/notifications",notificationRoutes);
app.use( "/api/saved-jobs", savedJobRoutes);
app.use("/api/company/dashboard",companyDashboardRoutes);
app.use("/api/student/dashboard",studentDashboardRoutes);
app.use( "/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin",adminRoutes);
app.use("/api/assessments", assessmentRoutes);
app.use("/api/admin/applications",adminApplicationRoutes);
app.use("/api/competitions", competitionRoutes);
app.use(
  "/api/saved-competitions",
  savedCompetitionRoutes
);
app.use(
  "/api/competition-applications",
  competitionApplicationRoutes
);
app.use(
  "/api/interviews",
  interviewRoutes
);

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SkillBridge Backend is running!"
  });
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`SkillBridge Backend running on port ${PORT}`);
});