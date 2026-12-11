const mongoose = require("mongoose");
const Internship = require("./models/Internship");
const User = require("./models/User");

require("dotenv").config();

/* =========================================================
   ROLES
========================================================= */

const roles = [
  {
    title: "Software Development Intern",
    skills: ["Java", "Python", "Git"],
  },
  {
    title: "Java Development Intern",
    skills: ["Java", "Spring Boot", "MySQL", "HTML", "CSS", "JavaScript"],
  },
  {
    title: "Frontend Developer Intern",
    skills: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "React Developer Intern",
    skills: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Backend Developer Intern",
    skills: ["Node.js", "Express.js", "MongoDB"],
  },
  {
    title: "Full Stack Developer Intern",
    skills: ["Java", "React", "MongoDB", "Git"],
  },
  {
    title: "Python Developer Intern",
    skills: ["Python", "Django", "SQL"],
  },
  {
    title: "Data Analyst Intern",
    skills: ["Python", "SQL", "Excel", "Power BI"],
  },
  {
    title: "Data Science Intern",
    skills: ["Python", "Pandas", "Machine Learning"],
  },
  {
    title: "Machine Learning Intern",
    skills: ["Python", "TensorFlow", "Machine Learning"],
  },
  {
    title: "AI Developer Intern",
    skills: ["Python", "AI", "Machine Learning"],
  },
  {
    title: "Cloud Computing Intern",
    skills: ["AWS", "Azure", "Docker"],
  },
  {
    title: "DevOps Intern",
    skills: ["Docker", "Kubernetes", "Jenkins"],
  },
  {
    title: "Cyber Security Intern",
    skills: ["Cyber Security", "Linux", "Networking"],
  },
  {
    title: "UI/UX Design Intern",
    skills: ["Figma", "UI Design", "UX Design"],
  },
  {
    title: "Mobile App Development Intern",
    skills: ["Flutter", "Dart", "Firebase"],
  },
  {
    title: "Android Developer Intern",
    skills: ["Java", "Kotlin", "Android"],
  },
  {
    title: "iOS Developer Intern",
    skills: ["Swift", "iOS", "Xcode"],
  },
  {
    title: "Web Development Intern",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Database Developer Intern",
    skills: ["SQL", "MySQL", "MongoDB"],
  },
];

/* =========================================================
   LOCATIONS
========================================================= */

const locations = [
  { city: "Pune", country: "India" },
  { city: "Mumbai", country: "India" },
  { city: "Bangalore", country: "India" },
  { city: "Hyderabad", country: "India" },
  { city: "Delhi", country: "India" },
  { city: "Chennai", country: "India" },
  { city: "Noida", country: "India" },
  { city: "Gurugram", country: "India" },
  { city: "Ahmedabad", country: "India" },
  { city: "Kolkata", country: "India" },

  { city: "New York", country: "USA" },
  { city: "San Francisco", country: "USA" },
  { city: "Seattle", country: "USA" },
  { city: "Boston", country: "USA" },
  { city: "Austin", country: "USA" },
  { city: "Chicago", country: "USA" },
  { city: "Los Angeles", country: "USA" },
  { city: "San Diego", country: "USA" },
  { city: "Denver", country: "USA" },
  { city: "Atlanta", country: "USA" },

  { city: "Toronto", country: "Canada" },
  { city: "Vancouver", country: "Canada" },
  { city: "Montreal", country: "Canada" },
  { city: "Calgary", country: "Canada" },
  { city: "Ottawa", country: "Canada" },

  { city: "London", country: "UK" },
  { city: "Manchester", country: "UK" },
  { city: "Birmingham", country: "UK" },
  { city: "Edinburgh", country: "UK" },
  { city: "Cambridge", country: "UK" },

  { city: "Berlin", country: "Germany" },
  { city: "Munich", country: "Germany" },
  { city: "Hamburg", country: "Germany" },
  { city: "Frankfurt", country: "Germany" },

  { city: "Paris", country: "France" },
  { city: "Lyon", country: "France" },
  { city: "Nice", country: "France" },

  { city: "Amsterdam", country: "Netherlands" },
  { city: "Rotterdam", country: "Netherlands" },

  { city: "Stockholm", country: "Sweden" },
  { city: "Oslo", country: "Norway" },
  { city: "Copenhagen", country: "Denmark" },
  { city: "Helsinki", country: "Finland" },

  { city: "Dublin", country: "Ireland" },

  { city: "Zurich", country: "Switzerland" },
  { city: "Geneva", country: "Switzerland" },

  { city: "Tokyo", country: "Japan" },
  { city: "Osaka", country: "Japan" },

  { city: "Seoul", country: "South Korea" },

  { city: "Singapore", country: "Singapore" },

  { city: "Dubai", country: "UAE" },
  { city: "Abu Dhabi", country: "UAE" },

  { city: "Sydney", country: "Australia" },
  { city: "Melbourne", country: "Australia" },
  { city: "Brisbane", country: "Australia" },

  { city: "São Paulo", country: "Brazil" },
  { city: "Mexico City", country: "Mexico" },

  { city: "Cape Town", country: "South Africa" },

  { city: "Tel Aviv", country: "Israel" },

  { city: "Remote", country: "Worldwide" },
];

/* =========================================================
   COMPANIES
========================================================= */

const companies = [
  "TechNova Solutions",
  "CodeCraft",
  "Innovate Labs",
  "FutureSoft",
  "GlobalTech",
  "CloudBridge",
  "NextGen Technologies",
  "DigitalWorks",
  "DataSphere",
  "ByteWorks",
  "DevCore",
  "SmartTech",
  "WebMatrix",
  "CodeSphere",
  "AI Labs",
  "TechBridge",
  "SoftwareHub",
  "CloudNova",
  "DigitalEdge",
  "InnovationWorks",
  "NextWave",
  "FutureTech",
  "DataWorks",
  "CyberCore",
  "AppWorks",
];

/* =========================================================
   OPTIONS
========================================================= */

const workModes = ["Remote", "Hybrid", "On-site"];

const durations = [
  "1 Month",
  "2 Months",
  "3 Months",
  "4 Months",
  "6 Months",
];

const stipends = [
  "₹5,000 - ₹10,000 / month",
  "₹10,000 - ₹20,000 / month",
  "₹20,000 - ₹30,000 / month",
  "₹30,000 - ₹50,000 / month",
  "Unpaid / Certificate",
];

/* =========================================================
   SEED FUNCTION
========================================================= */

const seedInternships = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    /* -----------------------------------------------
       FIND COMPANY USER
    ----------------------------------------------- */

    const companyUser = await User.findOne({
      email: "technova@gmail.com",
      role: "company",
    });

    if (!companyUser) {
      console.log(
        "TechNova company account not found."
      );

      process.exit(1);
    }

    console.log(
      "Company found:",
      companyUser.name
    );

    /* -----------------------------------------------
       PREVENT DUPLICATE SEEDING
    ----------------------------------------------- */

    const existingCount = await Internship.countDocuments();

    if (existingCount > 1) {
      console.log(
        `Database already contains ${existingCount} internships.`
      );

      console.log(
        "Seed cancelled to prevent duplicates."
      );

      process.exit(0);
    }

    /* -----------------------------------------------
       REMOVE EXISTING INTERNSHIPS
       Only the old test internship will be removed.
    ----------------------------------------------- */

    await Internship.deleteMany({});

    console.log(
      "Old internship data cleared."
    );

    /* -----------------------------------------------
       GENERATE INTERNSHIPS
    ----------------------------------------------- */

    const internshipData = [];

    for (
      let roleIndex = 0;
      roleIndex < roles.length;
      roleIndex++
    ) {
      for (
        let locationIndex = 0;
        locationIndex < locations.length;
        locationIndex++
      ) {
        const role = roles[roleIndex];

        const location =
          locations[locationIndex];

        const isRealJavaInternship =
          role.title ===
            "Java Development Intern" &&
          location.city === "Pune";

        const company =
          isRealJavaInternship
            ? "TechNova Solutions"
            : companies[
                (roleIndex + locationIndex) %
                  companies.length
              ];

        const workMode =
          isRealJavaInternship
            ? "Hybrid"
            : location.city === "Remote"
              ? "Remote"
              : workModes[
                  (roleIndex + locationIndex) %
                    workModes.length
                ];

        const duration =
          isRealJavaInternship
            ? "6 Months"
            : durations[
                (roleIndex + locationIndex) %
                  durations.length
              ];

        const stipend =
          isRealJavaInternship
            ? "₹15,000/month"
            : stipends[
                (roleIndex + locationIndex) %
                  stipends.length
              ];

        const skills =
          isRealJavaInternship
            ? [
                "Java",
                "Spring Boot",
                "MySQL",
                "HTML",
                "CSS",
                "JavaScript",
              ]
            : role.skills;

        const description =
          isRealJavaInternship
            ? "Work on Java and full stack development projects."
            : `Join ${company} as a ${role.title}. You will work on practical projects, learn industry practices, collaborate with experienced developers, and improve your technical skills.`;

        const responsibilities =
          isRealJavaInternship
            ? [
                "Develop Java applications",
                "Work with REST APIs",
                "Fix bugs",
                "Collaborate with the development team",
              ]
            : [
                "Work on real-world development tasks",
                "Collaborate with team members",
                "Write clean and maintainable code",
                "Participate in meetings and discussions",
                "Learn industry development practices",
              ];

        internshipData.push({
          title: role.title,

          company,

          description,

          location: location.city,

          country: location.country,

          workMode,

          duration,

          stipend,

          skills,

          responsibilities,

          postedBy: companyUser._id,
        });
      }
    }

    /* -----------------------------------------------
       INSERT INTO MONGODB
    ----------------------------------------------- */

    const inserted =
      await Internship.insertMany(
        internshipData
      );

    console.log(
      `Successfully created ${inserted.length} internships.`
    );

    console.log(
      "Internship seeding completed successfully."
    );

    process.exit(0);

  } catch (error) {

    console.error(
      "Seed internships error:",
      error
    );

    process.exit(1);
  }
};

seedInternships();