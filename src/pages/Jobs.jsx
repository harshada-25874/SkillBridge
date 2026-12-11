import React, { useEffect, useState } from "react";

import "../App.css";
import "./Jobs.css";

/* =========================================================
   LOCATIONS
   ========================================================= */

const locations = [
  { country: "India", cities: ["Pune", "Mumbai", "Bangalore", "Hyderabad", "Chennai"] },
  { country: "USA", cities: ["New York", "San Francisco", "Seattle", "Boston", "Austin"] },
  { country: "Canada", cities: ["Toronto", "Vancouver", "Montreal", "Ottawa", "Calgary"] },
  { country: "UK", cities: ["London", "Manchester", "Birmingham", "Liverpool", "Edinburgh"] },
  { country: "Germany", cities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"] },
  { country: "France", cities: ["Paris", "Lyon", "Nice", "Toulouse", "Bordeaux"] },
  { country: "Australia", cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"] },
  { country: "Japan", cities: ["Tokyo", "Osaka", "Kyoto", "Nagoya", "Yokohama"] },
  { country: "Singapore", cities: ["Singapore"] },
  { country: "UAE", cities: ["Dubai", "Abu Dhabi", "Sharjah"] },
  { country: "Netherlands", cities: ["Amsterdam", "Rotterdam", "Utrecht"] },
  { country: "Sweden", cities: ["Stockholm", "Gothenburg", "Malmo"] },
  { country: "Switzerland", cities: ["Zurich", "Geneva", "Basel"] },
  { country: "Ireland", cities: ["Dublin", "Cork", "Galway"] },
  { country: "Spain", cities: ["Madrid", "Barcelona", "Valencia"] },
  { country: "Italy", cities: ["Rome", "Milan", "Turin"] },
];

/* =========================================================
   JOB ROLES
   ========================================================= */

const jobRoles = [
  {
    title: "Java Developer",
    skills: ["Java", "Spring Boot", "MySQL"],
  },
  {
    title: "Java Full Stack Developer",
    skills: ["Java", "Spring Boot", "React"],
  },
  {
    title: "Frontend Developer",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Backend Developer",
    skills: ["Node.js", "Express", "MongoDB"],
  },
  {
    title: "Full Stack Developer",
    skills: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "React Developer",
    skills: ["React", "JavaScript", "CSS"],
  },
  {
    title: "Python Developer",
    skills: ["Python", "Django", "SQL"],
  },
  {
    title: "Software Engineer",
    skills: ["Java", "Python", "DSA"],
  },
  {
    title: "Software Developer",
    skills: ["Java", "C++", "DSA"],
  },
  {
    title: "Web Developer",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Data Analyst",
    skills: ["Python", "SQL", "Power BI"],
  },
  {
    title: "Data Scientist",
    skills: ["Python", "Pandas", "Machine Learning"],
  },
  {
    title: "Machine Learning Engineer",
    skills: ["Python", "Machine Learning", "TensorFlow"],
  },
  {
    title: "AI Engineer",
    skills: ["Python", "AI", "Deep Learning"],
  },
  {
    title: "Cloud Engineer",
    skills: ["AWS", "Azure", "Docker"],
  },
  {
    title: "DevOps Engineer",
    skills: ["Docker", "Kubernetes", "Jenkins"],
  },
  {
    title: "Cybersecurity Engineer",
    skills: ["Cybersecurity", "Linux", "Networking"],
  },
  {
    title: "QA Engineer",
    skills: ["Testing", "Selenium", "Java"],
  },
  {
    title: "UI/UX Designer",
    skills: ["Figma", "UI Design", "UX Design"],
  },
  {
    title: "Android Developer",
    skills: ["Java", "Android", "Kotlin"],
  },
];

/* =========================================================
   COMPANIES
   ========================================================= */

const companies = [
  "TechNova Solutions",
  "GlobalSoft Technologies",
  "InnovateX Labs",
  "CodeCraft Systems",
  "NextGen Technologies",
  "CloudSphere",
  "DigitalEdge",
  "FutureStack",
  "ByteWorks",
  "DataBridge",
  "SmartTech Solutions",
  "AlphaSoft",
  "Vertex Technologies",
  "Prime Digital",
  "BlueWave Systems",
];

/* =========================================================
   GENERATE 1200 JOBS
   ========================================================= */

const generateJobs = () => {
  const jobs = [];

  const workModes = ["Remote", "Hybrid", "On-site"];

  const experiences = [
    "Fresher",
    "0-1 Years",
    "1-2 Years",
    "2-3 Years",
  ];

  const packages = [
    "3-5 LPA",
    "5-7 LPA",
    "7-10 LPA",
    "10-15 LPA",
    "15-20 LPA",
  ];

  for (let i = 0; i < 1200; i++) {
    const role = jobRoles[i % jobRoles.length];

    const locationData =
      locations[i % locations.length];

    const city =
      locationData.cities[
        Math.floor(i / locations.length) %
          locationData.cities.length
      ];

    const company =
      companies[i % companies.length];

    jobs.push({
      id: i + 1,

      title: role.title,

      company: company,

      country: locationData.country,

      location: city,

      workMode:
        workModes[i % workModes.length],

      experience:
        experiences[i % experiences.length],

      package:
        packages[i % packages.length],

      skills: role.skills,

      description:
        `We are looking for a talented ${role.title} to join ${company}. You will work on real-world projects, collaborate with talented developers and build high-quality software solutions.`,

      responsibilities: [
        "Develop and maintain high-quality applications.",
        "Write clean and reusable code.",
        "Work with the development team.",
        "Debug and solve technical problems.",
        "Participate in code reviews.",
      ],

      requirements: [
        `Good knowledge of ${role.skills[0]}.`,
        `Understanding of ${role.skills[1]}.`,
        "Good problem-solving skills.",
        "Good communication skills.",
        "Ability to work in a team.",
      ],
    });
  }

  return jobs;
};

const jobsData = generateJobs();

/* =========================================================
   JOBS COMPONENT
   ========================================================= */

const Jobs = () => {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [location, setLocation] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [experience, setExperience] = useState("");
  const [packageFilter, setPackageFilter] = useState("");

  const [savedJobs, setSavedJobs] = useState([]);
  const [showSaved, setShowSaved] = useState(false);

  const [selectedJob, setSelectedJob] = useState(null);
  const [showApply, setShowApply] = useState(false);

  const [application, setApplication] = useState({
    name: "",
    email: "",
    phone: "",
    resume: "",
    coverLetter: "",
  });

  const [backendJobs, setBackendJobs] = useState([]);
const [jobsLoading, setJobsLoading] = useState(true);

useEffect(() => {
  const fetchJobs = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/jobs"
      );

      const data = await response.json();

     if (data.success) {
  const jobs = (data.jobs || []).map((job) => ({
    ...job,
    id: job._id,
    package: job.salary || "Not disclosed",

    responsibilities: job.responsibilities || [
      "Develop and maintain high-quality applications.",
      "Write clean and reusable code.",
      "Work with the development team.",
      "Debug and solve technical problems.",
      "Participate in code reviews.",
    ],

    requirements: job.requirements || [
      `Good knowledge of ${job.skills?.[0] || "required technologies"}.`,
      `Understanding of ${job.skills?.[1] || "software development"}.`,
      "Good problem-solving skills.",
      "Good communication skills.",
      "Ability to work in a team.",
    ],
  }));

  setBackendJobs(jobs);
}
    } catch (error) {
      console.error("Jobs fetch error:", error);
    } finally {
      setJobsLoading(false);
    }
  };

  fetchJobs();
}, []);

useEffect(() => {
  const fetchSavedJobs = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setSavedJobs([]);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/saved-jobs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        const savedJobIds = (data.savedJobs || []).map(
          (savedJob) =>
            savedJob.jobId?._id || savedJob.jobId
        );

        setSavedJobs(savedJobIds);
      }
    } catch (error) {
      console.error("Saved jobs fetch error:", error);
    }
  };

  fetchSavedJobs();
}, []);
  /* =========================================================
     SAVE JOB
     ========================================================= */

 const toggleSave = async (id) => {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login before saving a job.");
    return;
  }

  try {
    if (savedJobs.includes(id)) {
      // UNSAVE JOB
      const response = await fetch(
        `http://localhost:5000/api/saved-jobs/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setSavedJobs((previous) =>
          previous.filter((jobId) => jobId !== id)
        );
      } else {
        alert(data.message || "Failed to unsave job.");
      }

    } else {
      // SAVE JOB
      const response = await fetch(
        "http://localhost:5000/api/saved-jobs",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            jobId: id,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setSavedJobs((previous) => [
          ...previous,
          id,
        ]);
      } else {
        alert(data.message || "Failed to save job.");
      }
    }
  } catch (error) {
    console.error("Save job error:", error);
    alert("Unable to connect to SkillBridge server.");
  }
};

  /* =========================================================
     FILTER JOBS
     ========================================================= */

 let filteredJobs = backendJobs.filter((job) => {
  const text = search.toLowerCase();

  const matchesSearch =
    job.title?.toLowerCase().includes(text) ||
    job.company?.toLowerCase().includes(text) ||
    job.location?.toLowerCase().includes(text) ||
    job.country?.toLowerCase().includes(text) ||
    job.skills?.some((skill) =>
      skill.toLowerCase().includes(text)
    );

  return (
    matchesSearch &&
    (country === "" ||
      job.country === country) &&
    (location === "" ||
      job.location === location) &&
    (workMode === "" ||
      job.workMode === workMode) &&
    (experience === "" ||
      job.experience === experience) &&
    (packageFilter === "" ||
      job.salary === packageFilter)
  );
});
  /* =========================================================
     SAVED JOBS
     ========================================================= */

  if (showSaved) {
    filteredJobs = filteredJobs.filter(
      (job) => savedJobs.includes(job.id)
    );
  }

  /* =========================================================
     CLEAR FILTERS
     ========================================================= */

  const clearFilters = () => {
    setSearch("");
    setCountry("");
    setLocation("");
    setWorkMode("");
    setExperience("");
    setPackageFilter("");
  };

  /* =========================================================
     APPLY
     ========================================================= */

  const openApply = (job) => {
    setSelectedJob(job);
    setShowApply(true);
  };

  const submitApplication = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login before applying.");
    return;
  }

  try {
    const response = await fetch(
      "http://localhost:5000/api/applications",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
        jobId: selectedJob._id,
          coverLetter: application.coverLetter,
          resume: application.resume,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Failed to submit application.");
      return;
    }

    alert("Application submitted successfully! 🎉");

    setShowApply(false);

    setApplication({
      name: "",
      email: "",
      phone: "",
      resume: "",
      coverLetter: "",
    });

  } catch (error) {
    console.error("Job application error:", error);
    alert("Unable to connect to SkillBridge server.");
  }
};
  return (
    <div className="jobs-page">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="jobs-header">

        <div className="jobs-header-icon">
          💼
        </div>

        <div>
          <h1>Find Your Dream Job</h1>

          <p>
            Discover opportunities from companies
            around the world.
          </p>
        </div>

      </div>

      {/* =====================================================
          SEARCH + FILTERS
      ===================================================== */}

      <div className="jobs-filter-box">

        <div className="job-search">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search jobs, companies or skills..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <select
          value={country}
          onChange={(e) => {
            setCountry(e.target.value);
            setLocation("");
          }}
        >
          <option value="">
            🌍 All Countries
          </option>

          {locations.map((item) => (
            <option
              key={item.country}
              value={item.country}
            >
              {item.country}
            </option>
          ))}
        </select>

        <select
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        >
          <option value="">
            📍 All Locations
          </option>

          {locations
            .filter(
              (item) =>
                country === "" ||
                item.country === country
            )
            .flatMap((item) => item.cities)
            .map((city) => (
              <option
                key={city}
                value={city}
              >
                {city}
              </option>
            ))}
        </select>

        <select
          value={workMode}
          onChange={(e) =>
            setWorkMode(e.target.value)
          }
        >
          <option value="">
            💻 Work Mode
          </option>

          <option value="Remote">
            Remote
          </option>

          <option value="Hybrid">
            Hybrid
          </option>

          <option value="On-site">
            On-site
          </option>
        </select>

        <select
          value={experience}
          onChange={(e) =>
            setExperience(e.target.value)
          }
        >
          <option value="">
            👨‍💻 Experience
          </option>

          <option value="Fresher">
            Fresher
          </option>

          <option value="0-1 Years">
            0-1 Years
          </option>

          <option value="1-2 Years">
            1-2 Years
          </option>

          <option value="2-3 Years">
            2-3 Years
          </option>
        </select>

        {/* PACKAGE */}

        <select
          value={packageFilter}
          onChange={(e) =>
            setPackageFilter(e.target.value)
          }
        >
          <option value="">
            💰 Package
          </option>

          <option value="3-5 LPA">
            3-5 LPA
          </option>

          <option value="5-7 LPA">
            5-7 LPA
          </option>

          <option value="7-10 LPA">
            7-10 LPA
          </option>

          <option value="10-15 LPA">
            10-15 LPA
          </option>

          <option value="15-20 LPA">
            15-20 LPA
          </option>
        </select>

        <button
          className="clear-filter-btn"
          onClick={clearFilters}
        >
          ⚱ Clear
        </button>

      </div>

      {/* =====================================================
          SAVED JOBS
      ===================================================== */}

      <div className="job-top-buttons">

        <button
          className="saved-jobs-btn"
          onClick={() =>
            setShowSaved(true)
          }
        >
          ❤️
          <span>Saved Jobs</span>
          <b>{savedJobs.length}</b>
          <span>→</span>
        </button>

        {showSaved && (
          <button
            className="back-jobs-btn"
            onClick={() =>
              setShowSaved(false)
            }
          >
            ← Back to All Jobs
          </button>
        )}

      </div>

      {/* =====================================================
          RESULT
      ===================================================== */}

      <div className="jobs-result">
        💼 Showing {filteredJobs.length} jobs
      </div>

      {/* =====================================================
          JOB CARDS
      ===================================================== */}

      <div className="jobs-container">

        {filteredJobs.map((job) => {

          const isSaved =
            savedJobs.includes(job.id);

          return (
            <div
              className="job-card"
              key={job.id}
            >

              {/* TOP */}

              <div className="job-card-top">

                <div className="job-company-icon">
                  {job.company
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <button
                  className={
                    isSaved
                      ? "job-save-btn saved"
                      : "job-save-btn"
                  }
                  onClick={() =>
                    toggleSave(job.id)
                  }
                >
                  {isSaved
                    ? "♥"
                    : "♡"}
                </button>

              </div>

              {/* CONTENT */}

              <h2>
                {job.title}
              </h2>

              <h3>
                {job.company}
              </h3>

              <p className="job-location">
                📍 {job.location}, {job.country}
              </p>

              <div className="job-info-row">

                <span>
                  💼 {job.workMode}
                </span>

                <span>
                  ⏱ {job.experience}
                </span>

              </div>

              {/* PACKAGE */}

              <div className="job-package">
                💰 {job.package}
                <small> / year</small>
              </div>

              {/* SKILLS */}

              <div className="job-skills">

                {job.skills.map((skill) => (
                  <span key={skill}>
                    {skill}
                  </span>
                ))}

              </div>

              {/* DESCRIPTION */}

              <p className="job-description">
                {job.description}
              </p>

              {/* BUTTONS */}

              <div className="job-buttons">

                <button
                  className="job-details-btn"
                  onClick={() =>
                    setSelectedJob(job)
                  }
                >
                  View Details
                </button>

                <button
                  className="job-apply-btn"
                  onClick={() =>
                    openApply(job)
                  }
                >
                  Apply Now
                </button>

              </div>

            </div>
          );
        })}

      </div>

      {/* =====================================================
          NO JOBS
      ===================================================== */}

      {filteredJobs.length === 0 && (
        <div className="no-jobs">

          <h2>
            No Jobs Found 😕
          </h2>

          <p>
            Try changing your search
            or filters.
          </p>

          <button
            onClick={clearFilters}
          >
            Clear Filters
          </button>

        </div>
      )}

      {/* =====================================================
          DETAILS MODAL
      ===================================================== */}

      {selectedJob && !showApply && (
        <div
          className="job-modal-overlay"
          onClick={() =>
            setSelectedJob(null)
          }
        >

          <div
            className="job-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="job-modal-close"
              onClick={() =>
                setSelectedJob(null)
              }
            >
              ×
            </button>

            <div className="modal-job-icon">
              {selectedJob.company
                .charAt(0)
                .toUpperCase()}
            </div>

            <h2>
              {selectedJob.title}
            </h2>

            <h3>
              {selectedJob.company}
            </h3>

            <div className="job-modal-info">

              <p>
                📍 {selectedJob.location},{" "}
                {selectedJob.country}
              </p>

              <p>
                💼 {selectedJob.workMode}
              </p>

              <p>
                👨‍💻 {selectedJob.experience}
              </p>

              <p>
  💰 {selectedJob.package}
</p>
            </div>

            <div className="job-modal-section">

              <h3>
                Job Description
              </h3>

              <p>
                {selectedJob.description}
              </p>

            </div>

            <div className="job-modal-section">

              <h3>
                Responsibilities
              </h3>

              <ul>

                {selectedJob.responsibilities.map(
                  (item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}

              </ul>

            </div>

            <div className="job-modal-section">

              <h3>
                Requirements
              </h3>

              <ul>

                {selectedJob.requirements.map(
                  (item, index) => (
                    <li key={index}>
                      {item}
                    </li>
                  )
                )}

              </ul>

            </div>

            <div className="job-modal-section">

              <h3>
                Required Skills
              </h3>

              <div className="job-modal-skills">

                {selectedJob.skills.map(
                  (skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  )
                )}

              </div>

            </div>

            <button
              className="job-modal-apply"
              onClick={() =>
                setShowApply(true)
              }
            >
              Apply Now 🚀
            </button>

          </div>

        </div>
      )}

      {/* =====================================================
          APPLY MODAL
      ===================================================== */}

      {showApply && selectedJob && (
        <div
          className="job-modal-overlay"
          onClick={() =>
            setShowApply(false)
          }
        >

          <div
            className="job-apply-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="job-modal-close"
              onClick={() =>
                setShowApply(false)
              }
            >
              ×
            </button>

            <h2>
              Apply for Job
            </h2>

            <p className="apply-job-name">
              {selectedJob.title}
            </p>

            <p className="apply-company">
              {selectedJob.company}
            </p>

            <form
              onSubmit={
                submitApplication
              }
            >

              <label>
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                required
                value={application.name}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    name: e.target.value,
                  })
                }
              />

              <label>
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                required
                value={application.email}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    email: e.target.value,
                  })
                }
              />

              <label>
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                required
                value={application.phone}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    phone: e.target.value,
                  })
                }
              />

              <label>
                Resume Link
              </label>

              <input
                type="url"
                placeholder="Paste your resume link"
                required
                value={application.resume}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    resume: e.target.value,
                  })
                }
              />

              <label>
                Cover Letter
              </label>

              <textarea
                placeholder="Write a short cover letter..."
                rows="5"
                value={application.coverLetter}
                onChange={(e) =>
                  setApplication({
                    ...application,
                    coverLetter:
                      e.target.value,
                  })
                }
              />

              <button
                type="submit"
                className="submit-application-btn"
              >
                Submit Application 🚀
              </button>

            </form>

          </div>

        </div>
      )}

    </div>
  );
};

export default Jobs;