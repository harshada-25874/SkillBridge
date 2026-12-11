const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Competition = require("./models/Competition");

dotenv.config();

const categories = [
  "Hackathon",
  "Ideathon",
  "Coding",
  "DSA",
  "AI / ML",
  "Data Science",
  "Web Development",
  "App Development",
  "Cybersecurity / CTF",
  "Cloud / DevOps",
  "Open Source",
  "Innovation",
  "Startup",
  "Case Study",
  "UI/UX",
  "Project Competition",
];

const locations = [
  "Online",
  "Pune, Maharashtra",
  "Mumbai, Maharashtra",
  "Bengaluru, Karnataka",
  "Hyderabad, Telangana",
  "Delhi NCR",
  "Chennai, Tamil Nadu",
  "Kolkata, West Bengal",
  "Ahmedabad, Gujarat",
  "Jaipur, Rajasthan",
  "Noida, Uttar Pradesh",
  "Gurugram, Haryana",
  "Indore, Madhya Pradesh",
  "Nagpur, Maharashtra",
  "Kochi, Kerala",
];

const modes = [
  "Online",
  "Offline",
  "Hybrid",
];

const levels = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

const teamSizes = [
  "Individual",
  "1 - 2 Members",
  "2 - 4 Members",
  "2 - 5 Members",
  "3 - 5 Members",
];

const categorySkills = {
  Hackathon: [
    "Problem Solving",
    "Teamwork",
    "Innovation",
    "Technology",
  ],

  Ideathon: [
    "Innovation",
    "Research",
    "Presentation",
    "Business Thinking",
  ],

  Coding: [
    "Programming",
    "Problem Solving",
    "Java",
    "C++",
  ],

  DSA: [
    "Data Structures",
    "Algorithms",
    "Java",
    "Problem Solving",
  ],

  "AI / ML": [
    "Python",
    "Machine Learning",
    "Artificial Intelligence",
    "Deep Learning",
  ],

  "Data Science": [
    "Python",
    "SQL",
    "Pandas",
    "Data Analysis",
  ],

  "Web Development": [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
  ],

  "App Development": [
    "Android",
    "Flutter",
    "React Native",
    "Mobile Development",
  ],

  "Cybersecurity / CTF": [
    "Cybersecurity",
    "Networking",
    "Linux",
    "Cryptography",
  ],

  "Cloud / DevOps": [
    "AWS",
    "Docker",
    "CI/CD",
    "Cloud",
  ],

  "Open Source": [
    "Git",
    "GitHub",
    "Open Source",
    "Collaboration",
  ],

  Innovation: [
    "Innovation",
    "Research",
    "Problem Solving",
    "Design Thinking",
  ],

  Startup: [
    "Entrepreneurship",
    "Business",
    "Market Research",
    "Pitching",
  ],

  "Case Study": [
    "Business Analysis",
    "Research",
    "Problem Solving",
    "Presentation",
  ],

  "UI/UX": [
    "UI/UX",
    "Figma",
    "User Research",
    "Design Thinking",
  ],

  "Project Competition": [
    "Project Development",
    "Software Engineering",
    "Problem Solving",
    "GitHub",
  ],
};

const categoryNames = {
  Hackathon: "Hackathon",
  Ideathon: "Ideathon",
  Coding: "Coding",
  DSA: "DSA",
  "AI / ML": "AI & Machine Learning",
  "Data Science": "Data Science",
  "Web Development": "Web Development",
  "App Development": "App Development",
  "Cybersecurity / CTF": "Cybersecurity CTF",
  "Cloud / DevOps": "Cloud & DevOps",
  "Open Source": "Open Source",
  Innovation: "Innovation",
  Startup: "Startup",
  "Case Study": "Case Study",
  "UI/UX": "UI/UX Design",
  "Project Competition": "Project Competition",
};

const organizers = [
  "Tech Innovation Community",
  "Code India Community",
  "National Student Forum",
  "Developer Community India",
  "Campus Innovation Network",
  "Student Technology Council",
  "Industry Skills Foundation",
  "Digital India Community",
  "Future Tech Network",
  "Engineering Students Association",
];

const prizes = [
  "₹25,000",
  "₹50,000",
  "₹75,000",
  "₹1,00,000",
  "₹1,50,000",
  "₹2,00,000",
];

function getMode(index) {
  return modes[index % modes.length];
}

function getLocation(index, mode) {
  if (mode === "Online") {
    return "Online";
  }

  return locations[
    ((index + 1) % (locations.length - 1)) + 1
  ];
}

function getDate(index) {
  const day = 5 + (index % 20);

  return `${day} - ${day + 1} December 2026`;
}

function getDeadline(index) {
  const day = 1 + (index % 20);

  return `${day} December 2026`;
}

function createCompetition(category, index) {
  const mode = getMode(index);
  const location = getLocation(index, mode);
  const skills = categorySkills[category];

  return {
  id: `${category
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "-")}-${index + 1}`,

  title: `${categoryNames[category]} Challenge ${index + 1}`,

    category,

    organizer:
      organizers[index % organizers.length],

    location,

    mode,

    date: getDate(index),

    deadline: getDeadline(index),

    prize:
      prizes[index % prizes.length],

    teamSize:
      teamSizes[index % teamSizes.length],

    level:
      levels[index % levels.length],

    eligibility:
      "College Students and Recent Graduates",

    description:
      `Participate in this ${category.toLowerCase()} competition and solve practical problems while building industry-relevant skills.`,

    skills,

    registrationUrl:
      "https://example.com/competition-registration",
  };
}

const competitions = [];

categories.forEach((category) => {
  for (let i = 0; i < 60; i++) {
    competitions.push(
      createCompetition(category, i)
    );
  }
});

const seedCompetitions = async () => {
  try {
    await connectDB();

    await Competition.deleteMany();

    await Competition.insertMany(competitions);

    console.log(
      `${competitions.length} competitions added successfully!`
    );

    process.exit(0);
  } catch (error) {
    console.error(
      "Competition seed error:",
      error
    );

    process.exit(1);
  }
};

seedCompetitions();