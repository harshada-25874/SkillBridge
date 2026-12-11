const mongoose = require("mongoose");
const Job = require("./models/Job");
const User = require("./models/User");

const MONGO_URI = "mongodb://127.0.0.1:27017/skillbridge";

const jobTitles = [
  "Java Developer",
  "Java Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "React Developer",
  "Python Developer",
  "Data Analyst",
  "Data Scientist",
  "Machine Learning Engineer",
  "AI Engineer",
  "Cloud Engineer",
  "DevOps Engineer",
  "Cybersecurity Analyst",
  "QA Engineer",
  "UI/UX Designer",
  "Android Developer"
];

const companies = [
  "TechNova Solutions",
  "Infosys",
  "TCS",
  "Wipro",
  "Accenture",
  "Cognizant",
  "Capgemini",
  "HCL Technologies",
  "Persistent Systems",
  "Microsoft",
  "Google",
  "Amazon",
  "IBM",
  "Deloitte",
  "Oracle",
  "Adobe",
  "Zoho",
  "Freshworks",
  "LTIMindtree",
  "Tech Mahindra"
];

const locations = [
  { city: "Pune", country: "India" },
  { city: "Mumbai", country: "India" },
  { city: "Bangalore", country: "India" },
  { city: "Hyderabad", country: "India" },
  { city: "Chennai", country: "India" },
  { city: "Delhi", country: "India" },
  { city: "Noida", country: "India" },
  { city: "Gurgaon", country: "India" },
  { city: "New York", country: "USA" },
  { city: "Toronto", country: "Canada" },
  { city: "London", country: "UK" },
  { city: "Berlin", country: "Germany" },
  { city: "Paris", country: "France" },
  { city: "Sydney", country: "Australia" },
  { city: "Tokyo", country: "Japan" },
  { city: "Singapore", country: "Singapore" },
  { city: "Dubai", country: "UAE" },
  { city: "Amsterdam", country: "Netherlands" },
  { city: "Stockholm", country: "Sweden" },
  { city: "Zurich", country: "Switzerland" },
  { city: "Dublin", country: "Ireland" },
  { city: "Madrid", country: "Spain" },
  { city: "Milan", country: "Italy" }
];

const workModes = [
  "Remote",
  "Hybrid",
  "On-site"
];

const experiences = [
  "Fresher",
  "0-1 Years",
  "1-2 Years",
  "2-3 Years",
  "3-5 Years"
];

const salaries = [
  "3-5 LPA",
  "4-7 LPA",
  "5-8 LPA",
  "6-10 LPA",
  "8-12 LPA",
  "10-15 LPA",
  "12-18 LPA"
];

const skills = [
  "Java",
  "JavaScript",
  "React",
  "Node.js",
  "MongoDB",
  "SQL",
  "Python",
  "Spring Boot",
  "HTML",
  "CSS",
  "Git",
  "REST API",
  "AWS",
  "Docker"
];

const createJobs = (companyUserId) => {
  const jobs = [];

  for (let i = 1; i <= 1200; i++) {
    const title = jobTitles[(i - 1) % jobTitles.length];
    const company = companies[(i - 1) % companies.length];
    const location = locations[(i - 1) % locations.length];

    const jobSkills = [
      skills[(i - 1) % skills.length],
      skills[i % skills.length],
      skills[(i + 1) % skills.length]
    ];

    jobs.push({
      title,
      company,
      description: `We are looking for a talented ${title} to join ${company}. The candidate will work on real-world projects, collaborate with the development team, and contribute to building scalable software solutions.`,
      location: location.city,
      country: location.country,
      workMode: workModes[(i - 1) % workModes.length],
      experience: experiences[(i - 1) % experiences.length],
      salary: salaries[(i - 1) % salaries.length],
      skills: [...new Set(jobSkills)],
      postedBy: companyUserId
    });
  }

  return jobs;
};

const seedJobs = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected successfully");

    const companyUser = await User.findOne({
      role: "company"
    });

    if (!companyUser) {
      console.log("Company user not found.");
      process.exit(1);
    }

    await Job.deleteMany({});

    console.log("Old jobs deleted.");

    const jobs = createJobs(companyUser._id);

    await Job.insertMany(jobs);

    console.log("=================================");
    console.log("1200 jobs created successfully!");
    console.log("=================================");

    process.exit(0);
  } catch (error) {
    console.error("Seed jobs error:", error);
    process.exit(1);
  }
};

seedJobs();