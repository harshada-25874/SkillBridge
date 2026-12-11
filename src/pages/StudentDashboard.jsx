import React, { useEffect, useState } from "react";

import "./StudentDashboard.css";

import Profile from "./Profile";
import SkillAssessment from "./SkillAssessment";
import Competitions from "./Competitions";
import Internships from "./Internships";
import Jobs from "./Jobs";
import Notifications from "./Notifications";


const StudentDashboard = () => {
  
 

  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
const [dashboardLoading, setDashboardLoading] = useState(true);
  const [studentPhoto, setStudentPhoto] = useState(
  localStorage.getItem("studentPhoto") || ""
);

useEffect(() => {
  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/student/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (data.success) {
        setDashboardData(data);
      }
    } catch (error) {
      console.error("Student dashboard error:", error);
    } finally {
      setDashboardLoading(false);
    }
  };

  fetchDashboardData();
}, []);

  const menuItems = [
    {
      id: "dashboard",
      icon: "📊",
      name: "Dashboard",
    },
    {
      id: "profile",
      icon: "👤",
      name: "Profile",
    },
       {
  id: "assessment",
  icon: "🧠",
  name: "Skill Assessment",
},
        {
  id: "competitions",
  icon: "🏆",
  name: "Competitions",
},
{
      id: "internships",
      icon: "🎓",
      name: "Internships",
    },


    {
      id: "jobs",
      icon: "💼",
      name: "Jobs",
    },
    
 
    
    
    {
      id: "notifications",
      icon: "🔔",
      name: "Notifications",
    },

  ];

 
const handleMenuClick = (section) => {
  setActiveSection(section);

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  const renderDashboardHome = () => {
    return (
      <div className="student-dashboard-home">

        {/* HEADER */}
        <div className="student-dashboard-welcome">
          <div>
            <span className="student-dashboard-label">
              STUDENT DASHBOARD
            </span>

            <h1>Welcome 👋</h1>

            <p className="dashboard-description">
  Manage your profile, discover opportunities and improve
  your skills from one place.
</p>
          </div>

        </div>

        {/* QUICK STATS */}
        <div className="student-dashboard-stats">

          <div className="student-stat-card">
            <div className="student-stat-icon blue">
              💼
            </div>

            <div>
              <span>Applications</span>
             <strong>
  {(dashboardData?.statistics?.totalAppliedJobs ?? 0) +
  (dashboardData?.statistics?.totalAppliedInternships ?? 0)}
</strong>
              <small>Jobs & internships</small>
            </div>
          </div>

          <div className="student-stat-card">
            <div className="student-stat-icon purple">
              🏆
            </div>

            <div>
              <span>Shortlisted</span>
             <strong>
  {dashboardData?.statistics?.shortlistedApplications ?? 0}
</strong>
              <small>Application shortlisted</small>
            </div>
          </div>

          <div className="student-stat-card">
            <div className="student-stat-icon green">
              🧠
            </div>

            <div>
              <span>Assessments</span>
              <strong>10+</strong>
              <small>Skills available</small>
            </div>
          </div>

          <div className="student-stat-card">
  <div className="student-stat-icon purple">
    ❤️
  </div>

  <div>
    <span>Saved Jobs</span>
    <strong>
      {dashboardData?.statistics?.totalSavedJobs ?? 0}
    </strong>
    <small>Jobs saved</small>
  </div>
</div>

          <div className="student-stat-card">
            <div className="student-stat-icon orange">
              🔔
            </div>

            <div>
              <span>Notifications</span>
             <strong>
  {dashboardData?.statistics?.unreadNotifications ?? 0}
</strong>
              <small>New updates</small>
            </div>
          </div>

        </div>

        {/* MAIN GRID */}
        <div className="student-dashboard-grid">

          {/* PROFILE PROGRESS */}
          <div className="student-dashboard-card profile-progress-card">

            <div className="student-card-header">
              <div>
                <span className="student-card-label">
                  PROFILE
                </span>

                <h2>Complete Your Profile</h2>
              </div>

              <span className="profile-progress-number">
  {dashboardData?.statistics?.profileCompletion ?? 0}%
</span>
            </div>

            <div className="profile-progress-bar">
  <div
    style={{
      width: `${dashboardData?.statistics?.profileCompletion ?? 0}%`,
    }}
  ></div>
</div>

            <p>
              Complete your profile to improve your visibility
              and discover better opportunities.
            </p>

            <button
              className="student-primary-action"
              onClick={() => handleMenuClick("profile")}
            >
              Complete Profile →
            </button>

          </div>

          {/* QUICK ACTIONS */}
          <div className="student-dashboard-card">

            <div className="student-card-header">
              <div>
                <span className="student-card-label">
                  QUICK ACTIONS
                </span>

                <h2>Explore SkillBridge</h2>
              </div>
            </div>

            <div className="student-quick-actions">

              <button
                onClick={() => handleMenuClick("jobs")}
                className="student-quick-action"
              >
                <span>💼</span>
                <div>
                  <strong>Find Jobs</strong>
                  <small>Explore available jobs</small>
                </div>
                <b>→</b>
              </button>

              <button
           onClick={() => handleMenuClick("internships")}
                className="student-quick-action"
              >
                <span>🎓</span>
                <div>
                  <strong>Find Internships</strong>
                  <small>Discover internships</small>
                </div>
                <b>→</b>
              </button>

             

            </div>

          </div>

        </div>


       {/* CAREER SECTION */}
        <div className="student-career-banner">

          <div>
            <span>YOUR CAREER JOURNEY</span>

            <h2>
              Build your skills.
              <br />
              Find your career.
            </h2>

            <p>
              Keep improving your skills and explore opportunities
              that match your career goals.
            </p>
          </div>

          <div className="student-career-actions">


            <button
              onClick={() => handleMenuClick("jobs")}
            >
              Explore Jobs
            </button>

          </div>

        </div>

      </div>
    );
  };

  return (
    <div className="student-dashboard-layout">

      {/* =====================================================
          SIDEBAR
      ===================================================== */}

    <aside
  className={
    sidebarOpen
      ? "student-dashboard-sidebar sidebar-open"
      : "student-dashboard-sidebar sidebar-closed"
  }

>

{/* SIDEBAR HEADER */}

<div className="student-sidebar-header">

  {/* STUDENT PROFILE */}
  {sidebarOpen && (
    <div className="student-sidebar-profile">

      <div className="student-sidebar-profile-circle">

        {studentPhoto ? (
          <img
            src={studentPhoto}
            alt="Student"
            className="student-sidebar-profile-image"
          />
        ) : (
         <span className="student-sidebar-default-icon">
  <svg
    viewBox="0 0 24 24"
    width="42"
    height="42"
    fill="white"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7H4z" />
  </svg>
</span>
        )}

      </div>

      <strong>Harshada Dhaygude</strong>
      <span>Student</span>

    </div>
  )}

  {/* MENU BUTTON */}
  <button
    className="student-sidebar-menu-button"
    onClick={() => setSidebarOpen(!sidebarOpen)}
    title="Menu"
  >
    ☰
  </button>

</div>

{/* SIDEBAR MENU */}

<div className="student-sidebar-menu">

  {menuItems.map((item) => (
    <button
      key={item.id}
      className={
        activeSection === item.id
          ? "student-sidebar-item active"
          : "student-sidebar-item"
      }
      onClick={() => handleMenuClick(item.id)}
    >
      <span className="student-sidebar-icon">
        {item.icon}
      </span>

      {sidebarOpen && (
        <span className="student-sidebar-name">
          {item.name}
        </span>
      )}

      {sidebarOpen && activeSection === item.id && (
        <span className="student-sidebar-arrow">
          →
        </span>
      )}
    </button>
  ))}

</div>


  

</aside>


        

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main
  className={
    sidebarOpen
      ? "student-dashboard-main sidebar-is-open"
      : "student-dashboard-main sidebar-is-closed"
  }
>
        {/* TOP BAR */}
        <div className="student-dashboard-topbar">

          <div>
            <span className="student-current-section">
              {menuItems.find(
                (item) => item.id === activeSection
              )?.name}
            </span>
          </div>

          <div className="student-topbar-actions">

            <button
              className="student-notification-button"
              onClick={() => handleMenuClick("notifications")}
              title="Notifications"
            >
              🔔
              <span>
  {dashboardData?.statistics?.unreadNotifications ?? 0}
</span>
            </button>

            <div className="student-topbar-profile">
              <div className="student-topbar-avatar">
                👩‍🎓
              </div>

              <div>
                <strong>Student</strong>
                <span>Student Account</span>
              </div>
            </div>

          </div>

        </div>


        {/* =====================================================
            DASHBOARD HOME
        ===================================================== */}

        {activeSection === "dashboard" && (
  <div className="student-dashboard-section-wrapper">
    {renderDashboardHome()}
  </div>
)}

{activeSection === "profile" && (
  <div className="student-existing-page">
    <Profile />
  </div>
)}
{activeSection === "assessment" && (
  <div className="student-existing-page">
    <SkillAssessment />
  </div>
)}
{activeSection === "competitions" && (
  <div className="student-existing-page">
    <Competitions />
  </div>
)}


{activeSection === "internships" && (
  <div className="student-existing-page">
    <Internships />
  </div>
)}

{activeSection === "jobs" && (
  <div className="student-existing-page">
    <Jobs />
  </div>
)}





{activeSection === "notifications" && (
  <div className="student-existing-page">
    <Notifications />
  </div>
)}

       
      </main>

    </div>
  );
};

export default StudentDashboard;