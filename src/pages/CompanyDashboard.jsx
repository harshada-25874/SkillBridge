import React, { useState, useEffect } from "react";
import "./CompanyDashboard.css";

const CompanyDashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("Dashboard");

  const [companyName, setCompanyName] = useState("TechCorp");
  const [dashboardStats, setDashboardStats] = useState({
  totalJobs: 0,
  totalInternships: 0,
  totalApplications: 0,
});

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: "Software Developer",
      location: "Pune",
      experience: "0-2 Years",
      applicants: 15,
    },
    {
      id: 2,
      title: "Frontend Developer",
      location: "Mumbai",
      experience: "0-1 Years",
      applicants: 8,
    },
    {
      id: 3,
      title: "Backend Developer",
      location: "Bangalore",
      experience: "1-3 Years",
      applicants: 12,
    },
  ]);

  const [internships, setInternships] = useState([
    {
      id: 1,
      title: "Web Development Intern",
      location: "Pune",
      duration: "6 Months",
      stipend: "₹15,000/month",
      applicants: 10,
    },
    {
      id: 2,
      title: "Java Developer Intern",
      location: "Mumbai",
      duration: "3 Months",
      stipend: "₹10,000/month",
      applicants: 6,
    },
  ]);

  const [internshipApplicants, setInternshipApplicants] = useState([]);

  const [applicants, setApplicants] = useState([
    {
      id: 1,
      name: "Rahul Patil",
      email: "rahul@gmail.com",
      skills: "Java, React, SQL",
      qualification: "BE Computer Engineering",
      appliedFor: "Software Developer",
      status: "Applied",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@gmail.com",
      skills: "Python, Django, MongoDB",
      qualification: "BE Computer Engineering",
      appliedFor: "Backend Developer",
      status: "Applied",
    },
    {
      id: 3,
      name: "Amit Kumar",
      email: "amit@gmail.com",
      skills: "JavaScript, React, Node.js",
      qualification: "BCA",
      appliedFor: "Frontend Developer",
      status: "Applied",
    },
  ]);
const [interviews, setInterviews] = useState([]);

  const [jobForm, setJobForm] = useState({
    title: "",
    skills: "",
    qualification: "",
    experience: "",
    salary: "",
    location: "",
    description: "",
  });

  const [internshipForm, setInternshipForm] = useState({
    title: "",
    skills: "",
    duration: "",
    stipend: "",
    location: "",
    description: "",
  });

  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const [interviewForm, setInterviewForm] = useState({
  date: "",
  time: "",
  mode: "Online",
  meetingLink: "",
});

const [isSchedulingInterview, setIsSchedulingInterview] = useState(false);
const [showInterviewForm, setShowInterviewForm] = useState(false);

  const menuItems = [
    ["Dashboard", "⌂"],
    ["Company Profile", "●"],
    ["Post Job", "▣"],
    ["Post Internship", "◆"],
    ["Posted Jobs", "▤"],
    ["Posted Internship", "▥"],
    ["Applicants", "♟"],
["Internship Applicants", "♟"],
["Interviews", "◷"],
  ];

  const handleJobChange = (e) => {
    setJobForm({
      ...jobForm,
      [e.target.name]: e.target.value,
    });
  };

const fetchCompanyDashboard = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      console.log("Company login token not found");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/company/dashboard",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();
    console.log("INTERNSHIP APPLICATION API RESPONSE:", data);

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to fetch company dashboard"
      );
    }

    setDashboardStats({
      totalJobs: data.statistics?.totalJobs || 0,
      totalInternships:
        data.statistics?.totalInternships || 0,
      totalApplications:
        data.statistics?.totalApplications || 0,
    });

    if (data.jobs) {
  setJobs(data.jobs.map((job) => ({
    ...job,
    id: job._id,
    applicants: job.applicants || 0,
  })));
}

 if (data.internships) {
  setInternships(data.internships.map((internship) => ({
    ...internship,
    id: internship._id,
    applicants: internship.applicants || 0,
  })));
}
  } catch (error) {
    console.error(
      "Company dashboard error:",
      error
    );
  }
};


const fetchJobApplicants = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("Company token not found.");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/applications/company",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to fetch job applications"
      );
    }

const formattedApplicants =
  (data.applications || []).map(
    (application) => ({
      id: application._id,

      internshipId:
        application.internshipId?._id,

      studentId:
        application.studentId?._id,

      name:
        application.studentId?.name ||
        "Unknown Student",
        email:
          application.studentId?.email ||
          "No email",
        skills:
  application.studentProfile?.skills?.join(", ") ||
  "Not available",

qualification:
  application.studentProfile?.degree &&
  application.studentProfile?.branch
    ? `${application.studentProfile.degree} ${application.studentProfile.branch}`
    : application.studentProfile?.degree ||
      "Not available",

cgpa:
  application.studentProfile?.cgpa ??
  "Not available",

graduationYear:
  application.studentProfile?.graduationYear ??
  "Not available",

        appliedFor:

          application.jobId?.title ||
          "Job Application",
        status:
          application.status ||
          "Applied",
        type: "job",
      })
    );

    setApplicants(formattedApplicants);


  } catch (error) {
    console.error(
      "Fetch job applicants error:",
      error
    );
  }
};
const fetchInternshipApplicants = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("Company token not found.");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/internship-applications/company",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message ||
          "Failed to fetch internship applications"
      );
    }

    const formattedApplicants =
  (data.applications || []).map(
    (application) => ({
      id: application._id,

      internshipId:
        application.internshipId?._id,

      studentId:
        application.studentId?._id,

      name:
        application.studentId?.name ||
        "Unknown Student",
          email:
            application.studentId?.email ||
            "No email",
 skills:
  application.studentProfile?.skills?.join(", ") ||
  "Not available",

qualification:
  application.studentProfile?.degree &&
  application.studentProfile?.branch
    ? `${application.studentProfile.degree} ${application.studentProfile.branch}`
    : application.studentProfile?.degree ||
      "Not available",
          appliedFor:
            application.internshipId?.title ||
            "Internship",
          status:
            application.status ||
            "Applied",
          type: "internship",



          
      cgpa:
  application.studentProfile?.cgpa ?? "Not available",

graduationYear:
  application.studentProfile?.graduationYear ??
  "Not available",
        })
      );


    setInternshipApplicants(
      formattedApplicants
    );

  } catch (error) {
    console.error(
      "Fetch internship applicants error:",
      error
    );
  }
};
  const handleInternshipChange = (e) => {
    setInternshipForm({
      ...internshipForm,
      [e.target.name]: e.target.value,
    });
  };



  const fetchCompanyInterviews = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("Company token not found.");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/interviews/company",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to fetch interviews"
      );
    }

    const formattedInterviews =
      (data.interviews || []).map((interview) => ({
        id: interview._id,
        name:
          interview.studentId?.name ||
          "Unknown Student",
        position: interview.position,
        date: interview.date,
        time: interview.time,
        mode: interview.mode,
      }));

    setInterviews(formattedInterviews);

  } catch (error) {
    console.error(
      "Fetch company interviews error:",
      error
    );
  }
};




useEffect(() => {
  const loadCompanyData = async () => {
    await fetchCompanyDashboard();
    await fetchJobApplicants();
    await fetchInternshipApplicants();
    await fetchCompanyInterviews();
  };

  loadCompanyData();
}, []);

 const handlePostJob = async (e) => {
  e.preventDefault();

  if (!jobForm.title || !jobForm.location) {
    alert("Please enter Job Title and Location");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as a company.");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/jobs",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: jobForm.title,
          company: companyName,
          description:
            jobForm.description ||
            "Job opportunity posted by the company.",
          location: jobForm.location,
          country: "India",
          workMode: "On-site",
          experience:
            jobForm.experience || "Fresher",
          salary:
            jobForm.salary || "Not disclosed",
          skills: jobForm.skills
            ? jobForm.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean)
            : [],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to post job"
      );
    }

    setJobs((previous) => [
      data.job,
      ...previous,
    ]);

    setJobForm({
      title: "",
      skills: "",
      qualification: "",
      experience: "",
      salary: "",
      location: "",
      description: "",
    });

    alert("Job posted successfully!");

    setActiveSection("Posted Jobs");
    await fetchCompanyDashboard();
  } catch (error) {
    console.error("Post job error:", error);

    alert(
      error.message ||
        "Unable to post job."
    );
  }
};
const handlePostInternship = async (e) => {
  e.preventDefault();

  if (!internshipForm.title || !internshipForm.location) {
    alert("Please enter Internship Title and Location");
    return;
  }

  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as a company.");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/internships",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: internshipForm.title,
          company: companyName,
          description:
            internshipForm.description ||
            "Internship opportunity posted by the company.",
          location: internshipForm.location,
          country: "India",
          workMode: "On-site",
          duration:
            internshipForm.duration || "3 Months",
          stipend:
            internshipForm.stipend || "Not Specified",
          skills: internshipForm.skills
            ? internshipForm.skills
                .split(",")
                .map((skill) => skill.trim())
                .filter(Boolean)
            : [],
          responsibilities: [],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to post internship"
      );
    }

    setInternships((previous) => [
      {
        ...data.internship,
        id: data.internship._id,
        applicants: 0,
      },
      ...previous,
    ]);

    setInternshipForm({
      title: "",
      skills: "",
      duration: "",
      stipend: "",
      location: "",
      description: "",
    });

    alert("Internship posted successfully!");

    setActiveSection("Posted Internship");

    await fetchCompanyDashboard();

  } catch (error) {
    console.error(
      "Post internship error:",
      error
    );

    alert(
      error.message ||
        "Unable to post internship."
    );
  }
};

 const shortlistApplicant = async (id) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as a company.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/applications/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "Shortlisted",
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to shortlist applicant"
      );
    }

  setApplicants((previous) =>
  previous.map((applicant) =>
    applicant.id === id
      ? {
          ...applicant,
          status: "Shortlisted",
        }
      : applicant
  )
);

    alert("Applicant shortlisted successfully!");
  } catch (error) {
    console.error("Shortlist applicant error:", error);
    alert(
      error.message || "Unable to shortlist applicant."
    );
  }
};

  const rejectApplicant = async (id) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as a company.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/applications/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "Rejected",
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to reject applicant"
      );
    }
setApplicants((previous) =>
  previous.map((applicant) =>
    applicant.id === id
      ? {
          ...applicant,
          status: "Rejected",
        }
      : applicant
  )
);

    alert("Applicant rejected successfully!");
  } catch (error) {
    console.error("Reject applicant error:", error);
    alert(
      error.message || "Unable to reject applicant."
    );
  }
};

const shortlistInternshipApplicant = async (id) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as a company.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/internship-applications/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "Shortlisted",
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to shortlist internship applicant"
      );
    }
setInternshipApplicants((previous) =>
  previous.map((applicant) =>
    applicant.id === id
      ? { ...applicant, status: "Shortlisted" }
      : applicant
  )
);

    alert("Internship applicant shortlisted successfully!");
  } catch (error) {
    console.error(
      "Shortlist internship applicant error:",
      error
    );

    alert(
      error.message ||
        "Unable to shortlist internship applicant."
    );
  }
};


const rejectInternshipApplicant = async (id) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as a company.");
      return;
    }

    const response = await fetch(
      `http://localhost:5000/api/internship-applications/${id}/status`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: "Rejected",
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message || "Failed to reject internship applicant"
      );
    }

   setInternshipApplicants((previous) =>
  previous.map((applicant) =>
    applicant.id === id
      ? { ...applicant, status: "Rejected" }
      : applicant
  )
);

    alert("Internship applicant rejected successfully!");
  } catch (error) {
    console.error(
      "Reject internship applicant error:",
      error
    );

    alert(
      error.message ||
        "Unable to reject internship applicant."
    );
  }
};
const scheduleInterview = async (applicant) => {
  if (!applicant) return;

  console.log("SELECTED APPLICANT FOR INTERVIEW:", applicant);

  if (!applicant.studentId) {
    alert("Student ID is missing for this applicant.");
    console.log("Missing studentId:", applicant);
    return;
  }

  if (!applicant.id) {
    alert("Application ID is missing.");
    console.log("Missing applicationId:", applicant);
    return;
  }

  if (!applicant.appliedFor) {
    alert("Position is missing.");
    console.log("Missing position:", applicant);
    return;
  }

  if (!interviewForm.date || !interviewForm.time) {
    alert("Please select interview date and time.");
    return;
  }

  const interviewData = {
    studentId: applicant.studentId,
    applicationId: applicant.id,
    position: applicant.appliedFor,
    date: interviewForm.date,
    time: interviewForm.time,
    mode: interviewForm.mode,
    meetingLink: interviewForm.meetingLink,
  };

  console.log(
    "INTERVIEW DATA BEING SENT:",
    interviewData
  );

  try {
    setIsSchedulingInterview(true);

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login as a company.");
      return;
    }

    const response = await fetch(
      "http://localhost:5000/api/interviews",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(interviewData),
      }
    );

    const data = await response.json();

    console.log(
      "SCHEDULE INTERVIEW API RESPONSE:",
      data
    );

    if (!response.ok) {
      alert(
        data.message ||
          "Failed to schedule interview."
      );
      return;
    }

    const newInterview = data.interview;

    setInterviews((prev) => [
      ...prev,
      {
        id: newInterview._id,
        name:
          newInterview.studentId?.name ||
          applicant.name,
        position: newInterview.position,
        date: newInterview.date,
        time: newInterview.time,
        mode: newInterview.mode,
      },
    ]);

    setInterviewForm({
      date: "",
      time: "",
      mode: "Online",
      meetingLink: "",
    });

    setSelectedApplicant(null);
    setActiveSection("Interviews");
    setShowInterviewForm(false);

    alert("Interview scheduled successfully!");

  } catch (error) {
    console.error(
      "Schedule interview error:",
      error
    );

    alert(
      "Server error while scheduling interview."
    );

  } finally {
    setIsSchedulingInterview(false);
  }
};

  return (
    <div className="company-dashboard">

      {/* SIDEBAR */}

      <aside
        className={
          sidebarOpen
            ? "company-sidebar sidebar-open"
            : "company-sidebar sidebar-closed"
        }
      >
        <div className="company-sidebar-header">

          {sidebarOpen && (
            <div>
              <h2>Company Panel</h2>
              <p>Manage your company & hiring</p>
            </div>
          )}

          <button
            className="company-sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

        </div>

        <div className="company-sidebar-menu">

          {menuItems.map(([name, icon]) => (
            <button
              key={name}
              className={
                activeSection === name
                  ? "company-menu-item active"
                  : "company-menu-item"
              }
              onClick={() => setActiveSection(name)}
            >
              <span className="company-menu-icon">{icon}</span>

              {sidebarOpen && (
                <span className="company-menu-text">{name}</span>
              )}
            </button>
          ))}

        </div>
      </aside>

      {/* MAIN CONTENT */}

      <main
        className={
          sidebarOpen
            ? "company-dashboard-main sidebar-is-open"
            : "company-dashboard-main sidebar-is-closed"
        }
      >

        {/* HEADER */}

        <div className="company-dashboard-header">

          <div>
            <h1>{activeSection}</h1>

            <p>
              {activeSection === "Dashboard"
                ? `Welcome to your company dashboard, ${companyName}`
                : `Manage your ${activeSection.toLowerCase()}`}
            </p>
          </div>

          <div className="company-top-profile">

            <div className="company-top-avatar">
              TC
            </div>

            <div className="company-top-info">
              <strong>{companyName}</strong>
              <span>Technology • Pune, Maharashtra</span>
            </div>

            <span className="company-arrow">›</span>

          </div>

        </div>

        {/* ================= DASHBOARD ================= */}

        {activeSection === "Dashboard" && (
          <>
            <div className="company-stats-grid">

              <div className="company-stat-card blue-stat">
                <div className="stat-icon-box">💼</div>

                <div className="stat-content">
                  <p>Posted Jobs</p>
                 <h2>{dashboardStats.totalJobs}</h2>

                  <button onClick={() => setActiveSection("Posted Jobs")}>
                    View all jobs →
                  </button>
                </div>
              </div>

              <div className="company-stat-card green-stat">
                <div className="stat-icon-box">🎓</div>

                <div className="stat-content">
                  <p>Internships</p>
                  <h2>{dashboardStats.totalInternships}</h2>

                  <button
                    onClick={() => setActiveSection("Posted Internship")}
                  >
                    View all internships →
                  </button>
                </div>
              </div>

              <div className="company-stat-card purple-stat">
                <div className="stat-icon-box">👥</div>

                <div className="stat-content">
                  <p>Applicants</p>
                 <h2>{dashboardStats.totalApplications}</h2>

                  <button onClick={() => setActiveSection("Applicants")}>
                    View all applicants →
                  </button>
                </div>
              </div>

              <div className="company-stat-card orange-stat">
                <div className="stat-icon-box">🕐</div>

                <div className="stat-content">
                  <p>Interviews</p>
                  <h2>{interviews.length}</h2>

                  <button onClick={() => setActiveSection("Interviews")}>
                    View all interviews →
                  </button>
                </div>
              </div>

            </div>

            {/* GROW TEAM */}

            <div className="grow-team-card">

              <div className="grow-team-image">
                🏢
              </div>

              <div className="grow-team-content">

                <span className="grow-label">
                  🚀 Grow Your Team
                </span>

                <h2>
                  Post Jobs, Offer Internships and
                  <br />
                  Find the Best Talent for Your Company.
                </h2>

                <p>
                  Reach out to talented students and freshers,
                  and build your dream team.
                </p>

                <button
                  className="main-blue-button"
                  onClick={() => setActiveSection("Post Job")}
                >
                  Post a Job →
                </button>

              </div>

            </div>

            {/* BOTTOM */}

            <div className="dashboard-bottom-grid">

              <div className="dashboard-panel">

                <div className="panel-header">
                  <h2>💼 Recent Activity</h2>

                  <button
                    onClick={() => setActiveSection("Applicants")}
                  >
                    View All →
                  </button>
                </div>

                <div className="activity-list">

                  <div className="activity-item">
                    <span className="activity-icon green">✓</span>
                    <span>New application received for Software Developer</span>
                    <small>2 hours ago</small>
                  </div>

                  <div className="activity-item">
                    <span className="activity-icon purple">◆</span>
                    <span>New internship posted: Web Development Intern</span>
                    <small>4 hours ago</small>
                  </div>

                  <div className="activity-item">
                    <span className="activity-icon blue">◷</span>
                    <span>Interview scheduled with Rahul Patil</span>
                    <small>6 hours ago</small>
                  </div>

                  <div className="activity-item">
                    <span className="activity-icon green">✓</span>
                    <span>Job posted: Frontend Developer</span>
                    <small>1 day ago</small>
                  </div>

                </div>
              </div>

              {/* QUICK ACTIONS */}

              <div className="dashboard-panel">

                <div className="panel-header">
                  <h2>⚡ Quick Actions</h2>
                </div>

                <div className="quick-actions">

                  <button
                    onClick={() => setActiveSection("Post Job")}
                    className="quick-action blue"
                  >
                    <span>💼</span>

                    <div>
                      <strong>Post Job</strong>
                      <small>Create a new job posting</small>
                    </div>

                    <b>›</b>
                  </button>

                  <button
                    onClick={() => setActiveSection("Post Internship")}
                    className="quick-action green"
                  >
                    <span>🎓</span>

                    <div>
                      <strong>Post Internship</strong>
                      <small>Create a new internship</small>
                    </div>

                    <b>›</b>
                  </button>

                  <button
                    onClick={() => setActiveSection("Applicants")}
                    className="quick-action purple"
                  >
                    <span>👥</span>

                    <div>
                      <strong>View Applicants</strong>
                      <small>Check all applicants</small>
                    </div>

                    <b>›</b>
                  </button>

                  <button
                    onClick={() => setActiveSection("Interviews")}
                    className="quick-action orange"
                  >
                    <span>📅</span>

                    <div>
                      <strong>View Interviews</strong>
                      <small>Manage interview schedule</small>
                    </div>

                    <b>›</b>
                  </button>

                </div>
              </div>

            </div>
          </>
        )}

        {/* ================= COMPANY PROFILE ================= */}

        {activeSection === "Company Profile" && (
          <div className="dashboard-page-card">

            <h2>Company Profile</h2>

            <p className="page-subtitle">
              Update your company information
            </p>

            <div className="profile-form">

              <label>Company Name</label>

              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />

              <label>Industry</label>
              <input defaultValue="Technology" />

              <label>Location</label>
              <input defaultValue="Pune, Maharashtra" />

              <label>Website</label>
              <input placeholder="https://yourcompany.com" />

              <label>Company Description</label>

              <textarea
                rows="5"
                placeholder="Enter company description..."
              />

              <button
                className="main-blue-button"
                onClick={() => alert("Company profile updated!")}
              >
                Save Profile
              </button>

            </div>

          </div>
        )}

        {/* ================= POST JOB ================= */}

        {activeSection === "Post Job" && (
          <div className="dashboard-page-card">

            <h2>Post New Job</h2>

            <p className="page-subtitle">
              Fill in the details to post a new job
            </p>

            <form onSubmit={handlePostJob}>

              <div className="form-two-column">

                <div>
                  <label>Job Title</label>
                  <input
                    name="title"
                    value={jobForm.title}
                    onChange={handleJobChange}
                    placeholder="Software Developer"
                  />
                </div>

                <div>
                  <label>Required Skills</label>
                  <input
                    name="skills"
                    value={jobForm.skills}
                    onChange={handleJobChange}
                    placeholder="Java, React, SQL"
                  />
                </div>

                <div>
                  <label>Qualification</label>
                  <input
                    name="qualification"
                    value={jobForm.qualification}
                    onChange={handleJobChange}
                    placeholder="BE / BTech"
                  />
                </div>

                <div>
                  <label>Experience</label>
                  <input
                    name="experience"
                    value={jobForm.experience}
                    onChange={handleJobChange}
                    placeholder="0-2 Years"
                  />
                </div>

                <div>
                  <label>Salary</label>
                  <input
                    name="salary"
                    value={jobForm.salary}
                    onChange={handleJobChange}
                    placeholder="₹5,00,000 - ₹10,00,000"
                  />
                </div>

                <div>
                  <label>Location</label>
                  <input
                    name="location"
                    value={jobForm.location}
                    onChange={handleJobChange}
                    placeholder="Pune"
                  />
                </div>

              </div>

              <label>Job Description</label>

              <textarea
                name="description"
                value={jobForm.description}
                onChange={handleJobChange}
                rows="6"
                placeholder="Enter job description..."
              />

              <button
                type="submit"
                className="main-blue-button"
              >
                Post Job
              </button>

            </form>

          </div>
        )}

        {/* ================= POST INTERNSHIP ================= */}

        {activeSection === "Post Internship" && (
          <div className="dashboard-page-card">

            <h2>Post New Internship</h2>

            <p className="page-subtitle">
              Fill in the details to post a new internship
            </p>

            <form onSubmit={handlePostInternship}>

              <div className="form-two-column">

                <div>
                  <label>Internship Title</label>

                  <input
                    name="title"
                    value={internshipForm.title}
                    onChange={handleInternshipChange}
                    placeholder="Web Development Intern"
                  />
                </div>

                <div>
                  <label>Required Skills</label>

                  <input
                    name="skills"
                    value={internshipForm.skills}
                    onChange={handleInternshipChange}
                    placeholder="HTML, CSS, JavaScript"
                  />
                </div>

                <div>
                  <label>Duration</label>

                  <input
                    name="duration"
                    value={internshipForm.duration}
                    onChange={handleInternshipChange}
                    placeholder="6 Months"
                  />
                </div>

                <div>
                  <label>Stipend</label>

                  <input
                    name="stipend"
                    value={internshipForm.stipend}
                    onChange={handleInternshipChange}
                    placeholder="₹15,000/month"
                  />
                </div>

                <div>
                  <label>Location</label>

                  <input
                    name="location"
                    value={internshipForm.location}
                    onChange={handleInternshipChange}
                    placeholder="Pune"
                  />
                </div>

              </div>

              <label>Internship Description</label>

              <textarea
                name="description"
                value={internshipForm.description}
                onChange={handleInternshipChange}
                rows="6"
                placeholder="Enter internship description..."
              />

              <button
                type="submit"
                className="main-blue-button"
              >
                Post Internship
              </button>

            </form>

          </div>
        )}

        {/* ================= POSTED JOBS ================= */}

        {activeSection === "Posted Jobs" && (
          <div className="dashboard-page-card">

            <div className="page-card-header">

              <div>
                <h2>Posted Jobs</h2>

                <p className="page-subtitle">
                  Manage your posted jobs
                </p>
              </div>

              <button
                className="main-blue-button"
                onClick={() => setActiveSection("Post Job")}
              >
                + Post New Job
              </button>

            </div>

            <div className="dashboard-table-wrapper">

              <table className="dashboard-table">

                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Experience</th>
                    <th>Applicants</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>

                  {jobs.map((job) => (
                    <tr key={job.id}>

                      <td>
                        <strong>{job.title}</strong>
                      </td>

                      <td>{job.location}</td>

                      <td>{job.experience}</td>

                      <td>{job.applicants}</td>

                      <td>
                        <span className="active-status">
                          Active
                        </span>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>
        )}

        {/* ================= POSTED INTERNSHIP ================= */}

        {activeSection === "Posted Internship" && (
          <div className="dashboard-page-card">

            <div className="page-card-header">

              <div>
                <h2>Posted Internships</h2>

                <p className="page-subtitle">
                  Manage your internship listings
                </p>
              </div>

              <button
                className="main-blue-button"
                onClick={() => setActiveSection("Post Internship")}
              >
                + Post New Internship
              </button>

            </div>

            <div className="dashboard-table-wrapper">

              <table className="dashboard-table">

                <thead>
                  <tr>
                    <th>Internship</th>
                    <th>Location</th>
                    <th>Duration</th>
                    <th>Stipend</th>
                    <th>Applicants</th>
                  </tr>
                </thead>

                <tbody>

                  {internships.map((internship) => (
                    <tr key={internship.id}>

                      <td>
                        <strong>{internship.title}</strong>
                      </td>

                      <td>{internship.location}</td>

                      <td>{internship.duration}</td>

                      <td>{internship.stipend}</td>

                      <td>{internship.applicants}</td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>
        )}

        {/* ================= APPLICANTS ================= */}

        {activeSection === "Applicants" && (
          <div className="dashboard-page-card">

            <h2>Applicants</h2>

            <p className="page-subtitle">
              View and manage job applicants
            </p>

            <div className="dashboard-table-wrapper">

              <table className="dashboard-table">

               <thead>
  <tr>
    <th>Candidate</th>
    <th>Skills</th>
    <th>Qualification</th>
    <th>CGPA</th>
    <th>Graduation</th>
    <th>Applied For</th>
    <th>Status</th>
    <th>Actions</th>
  </tr>
</thead>

                <tbody>

                  {applicants.map((applicant) => (
                    <tr key={applicant.id}>

                      <td>

                        <div className="applicant-cell">

                          <div className="applicant-avatar">
                            {applicant.name.charAt(0)}
                          </div>

                          <div>
                            <strong>
                              {applicant.name}
                            </strong>

                            <small>
                              {applicant.email}
                            </small>
                          </div>

                        </div>

                      </td>

                      <td>{applicant.skills}</td>

                     <td>{applicant.qualification}</td>

<td>{applicant.cgpa}</td>

<td>{applicant.graduationYear}</td>

<td>{applicant.appliedFor}</td>

                      <td>

                        <span
                          className={
                            applicant.status === "Shortlisted"
                              ? "shortlisted-status"
                              : applicant.status === "Rejected"
                              ? "rejected-status"
                              : "applied-status"
                          }
                        >
                          {applicant.status}
                        </span>

                      </td>

                      <td>

                        <button
                          className="view-button"
                          onClick={() =>
                            setSelectedApplicant(applicant)
                          }
                        >
                          View
                        </button>

                        <button
                          className="shortlist-button"
                          onClick={() =>
                            shortlistApplicant(applicant.id)
                          }
                        >
                          Shortlist
                        </button>

                        <button
                          className="reject-button"
                          onClick={() =>
                            rejectApplicant(applicant.id)
                          }
                        >
                          Reject
                        </button>

                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>
        )}


        {activeSection === "Internship Applicants" && (
  <div className="dashboard-page-card">
    <h2>Internship Applicants</h2>
    <p className="page-subtitle">
      View and manage internship applicants
    </p>

    <div className="dashboard-table-wrapper">
      <table className="dashboard-table">
        <thead>
  <tr>
    <th>Candidate</th>
    <th>Skills</th>
    <th>Qualification</th>
    <th>CGPA</th>
    <th>Graduation</th>
    <th>Applied For</th>
    <th>Status</th>
    <th>Actions</th>
  </tr>
</thead>

        <tbody>
          {internshipApplicants.length === 0 ? (
            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No internship applicants found.
              </td>
            </tr>
          ) : (
            internshipApplicants.map((applicant) => (
              <tr key={applicant.id}>
                <td>
                  <strong>{applicant.name}</strong>
                  <br />
                  <small>{applicant.email}</small>
                </td>

                <td>{applicant.skills}</td>

               <td>{applicant.qualification}</td>

<td>{applicant.cgpa}</td>

<td>{applicant.graduationYear}</td>

<td>{applicant.appliedFor}</td>

                <td>
                  <span className={`status-badge ${applicant.status.toLowerCase().replace(" ", "-")}`}>
                    {applicant.status}
                  </span>
                </td>

                <td>
                  <button
                    className="view-button"
                    onClick={() => setSelectedApplicant(applicant)}
                  >
                    View
                  </button>

                  <button
                    className="shortlist-button"
                    onClick={() =>
                      shortlistInternshipApplicant(applicant.id)
                    }
                  >
                    Shortlist
                  </button>

                  <button
                    className="reject-button"
                    onClick={() =>
                      rejectInternshipApplicant(applicant.id)
                    }
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
)}

        {/* ================= INTERVIEWS ================= */}

        {activeSection === "Interviews" && (
          <div className="dashboard-page-card">

            <div className="page-card-header">

              <div>
                <h2>Scheduled Interviews</h2>

                <p className="page-subtitle">
                  Manage your upcoming interviews
                </p>
              </div>

              <button
                className="main-blue-button"
                onClick={() => setActiveSection("Applicants")}
              >
                + Schedule Interview
              </button>

            </div>

            <div className="dashboard-table-wrapper">

              <table className="dashboard-table">

                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Position</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Mode</th>
                  </tr>
                </thead>

                <tbody>

                  {interviews.map((interview) => (
                    <tr key={interview.id}>

                      <td>
                        <strong>{interview.name}</strong>
                      </td>

                      <td>{interview.position}</td>

                      <td>{interview.date}</td>

                      <td>{interview.time}</td>

                      <td>
                        <span className="online-status">
                          {interview.mode}
                        </span>
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>
        )}

      </main>

      {/* APPLICANT MODAL */}

      {selectedApplicant && (
        <div className="applicant-modal-overlay">

          <div className="applicant-modal">

            <button
              className="modal-close"
              onClick={() => setSelectedApplicant(null)}
            >
              ×
            </button>

            <div className="modal-avatar">
              {selectedApplicant.name.charAt(0)}
            </div>

            <h2>{selectedApplicant.name}</h2>

            <p>{selectedApplicant.email}</p>

            <div className="modal-details">

              <p>
                <strong>Skills:</strong>{" "}
                {selectedApplicant.skills}
              </p>

              <p>
                <strong>Qualification:</strong>{" "}
                {selectedApplicant.qualification}
              </p>

              <p>
  <strong>CGPA:</strong>{" "}
  {selectedApplicant.cgpa ?? "Not available"}
</p>

<p>
  <strong>Graduation Year:</strong>{" "}
  {selectedApplicant.graduationYear ?? "Not available"}
</p>

              <p>
                <strong>Applied For:</strong>{" "}
                {selectedApplicant.appliedFor}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedApplicant.status}
              </p>

            </div>

            <div className="modal-buttons">

              <button
                className="shortlist-button"
                onClick={() => {
  if (selectedApplicant.type === "internship") {
    shortlistInternshipApplicant(selectedApplicant.id);
  } else {
    shortlistApplicant(selectedApplicant.id);
  }

  setSelectedApplicant(null);
}}
                
              >
                Shortlist
              </button>
<button
  className="main-blue-button"
  onClick={() => {
    setInterviewForm({
      date: "",
      time: "",
      mode: "Online",
      meetingLink: "",
    });

    setShowInterviewForm(true);
  }}
>
  Schedule Interview
</button>

            </div>

          </div>

        </div>
      )}

            {showInterviewForm && selectedApplicant && (
        <div className="applicant-modal-overlay">

          <div className="applicant-modal">
<button
  className="modal-close"
  onClick={() => {
    setShowInterviewForm(false);
    setSelectedApplicant(null);
  }}
>
  ×
</button>

            <div className="modal-avatar">
              {selectedApplicant.name.charAt(0)}
            </div>

            <h2>Schedule Interview</h2>

            <p>
              Schedule interview for{" "}
              <strong>{selectedApplicant.name}</strong>
            </p>

            <div className="modal-details">

              <p>
                <strong>Position:</strong>{" "}
                {selectedApplicant.appliedFor}
              </p>

              <label>Interview Date</label>

              <input
                type="date"
                value={interviewForm.date}
                onChange={(e) =>
                  setInterviewForm({
                    ...interviewForm,
                    date: e.target.value,
                  })
                }
              />

              <label>Interview Time</label>

              <input
                type="time"
                value={interviewForm.time}
                onChange={(e) =>
                  setInterviewForm({
                    ...interviewForm,
                    time: e.target.value,
                  })
                }
              />

              <label>Interview Mode</label>

              <select
                value={interviewForm.mode}
                onChange={(e) =>
                  setInterviewForm({
                    ...interviewForm,
                    mode: e.target.value,
                  })
                }
              >
                <option value="Online">Online</option>
                <option value="Physical">Physical</option>
              </select>

              {interviewForm.mode === "Online" && (
                <>
                  <label>Meeting Link</label>

                  <input
                    type="url"
                    placeholder="https://meet.google.com/..."
                    value={interviewForm.meetingLink}
                    onChange={(e) =>
                      setInterviewForm({
                        ...interviewForm,
                        meetingLink: e.target.value,
                      })
                    }
                  />
                </>
              )}

            </div>

            <div className="modal-buttons">

              <button
                className="view-button"
                onClick={() => setShowInterviewForm(false)}
              >
                Cancel
              </button>

              <button
                className="main-blue-button"
                onClick={() =>
                  scheduleInterview(selectedApplicant)
                }
                disabled={isSchedulingInterview}
              >
                {isSchedulingInterview
                  ? "Scheduling..."
                  : "Schedule Interview"}
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default CompanyDashboard;