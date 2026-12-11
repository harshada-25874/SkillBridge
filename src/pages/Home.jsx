import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [selectedRole, setSelectedRole] = useState("Java Full Stack Developer");
  const [selectedSkill, setSelectedSkill] = useState("Java");

  const roles = {
    "Java Full Stack Developer": {
      readiness: 78,
      skills: ["Java", "Spring Boot", "React", "SQL"],
      jobs: 124,
      internships: 68,
    },
    "Frontend Developer": {
      readiness: 72,
      skills: ["HTML", "CSS", "JavaScript", "React"],
      jobs: 98,
      internships: 54,
    },
    "Backend Developer": {
      readiness: 69,
      skills: ["Java", "Node.js", "MongoDB", "SQL"],
      jobs: 86,
      internships: 47,
    },
    "Data Analyst": {
      readiness: 64,
      skills: ["Python", "SQL", "Excel", "Power BI"],
      jobs: 76,
      internships: 39,
    },
  };

  const skillInfo = {
    Java: {
      level: "Intermediate",
      related: "Backend Development",
      recommendation: "Learn Spring Boot",
    },
    React: {
      level: "Beginner",
      related: "Frontend Development",
      recommendation: "Practice React Projects",
    },
    Python: {
      level: "Intermediate",
      related: "Data & Backend",
      recommendation: "Learn Data Analysis",
    },
    SQL: {
      level: "Intermediate",
      related: "Database",
      recommendation: "Practice SQL Queries",
    },
    MongoDB: {
      level: "Beginner",
      related: "Database",
      recommendation: "Build MongoDB Projects",
    },
    JavaScript: {
      level: "Intermediate",
      related: "Web Development",
      recommendation: "Practice DOM & APIs",
    },
  };

  const currentRole = roles[selectedRole];
  const currentSkill = skillInfo[selectedSkill];

  return (
    <div className="sb-home">

      {/* ================= HERO ================= */}

      <section className="sb-hero">
        <div className="sb-hero-content">

          <div className="sb-hero-text">

            <span className="sb-badge">
              🚀 Built for Student Careers
            </span>

            <h1>
              Build Skills.
              <br />
              <span>Build Your Career.</span>
            </h1>

            <p>
              SkillBridge helps students build job-ready skills,
              discover opportunities and understand exactly what
              they need to become career-ready.
            </p>

            <div className="sb-hero-buttons">

              {/* CHANGED REGISTER → LOGIN */}
              <Link to="/student-dashboard" className="sb-primary-btn">
  Start Your Journey →
</Link>

              <Link to="/jobs" className="sb-secondary-btn">
                Explore Opportunities
              </Link>

            </div>

            <div className="sb-trust">
              <div>
                <strong>500+</strong>
                <span>Opportunities</span>
              </div>

              <div>
                <strong>50+</strong>
                <span>Career Skills</span>
              </div>

              <div>
                <strong>100+</strong>
                <span>Students</span>
              </div>
            </div>

          </div>

          {/* HERO DASHBOARD */}

          <div className="sb-dashboard">

            <div className="sb-dashboard-header">
              <div>
                <span>Career Dashboard</span>
                <h3>Welcome, Student 👋</h3>
              </div>

              <div className="sb-online-dot">
                ●
              </div>
            </div>

            <div className="sb-readiness-card">

              <div className="sb-readiness-info">
                <span>Career Readiness</span>
                <strong>{currentRole.readiness}%</strong>
              </div>

              <div className="sb-progress">
                <div
                  style={{ width: `${currentRole.readiness}%` }}
                ></div>
              </div>

              <small>
                Keep learning to become job ready.
              </small>

            </div>

            <div className="sb-dashboard-grid">

              <div className="sb-mini-card">
                <span>💻</span>
                <strong>Skills</strong>
                <p>{currentRole.skills.length} Added</p>
              </div>

              <div className="sb-mini-card">
                <span>📁</span>
                <strong>Projects</strong>
                <p>2 Added</p>
              </div>

              <div className="sb-mini-card">
                <span>🏆</span>
                <strong>Certificates</strong>
                <p>3 Added</p>
              </div>

              <div className="sb-mini-card">
                <span>💼</span>
                <strong>Matches</strong>
                <p>{currentRole.jobs} Jobs</p>
              </div>

            </div>

            <div className="sb-profile-status">

              <div>
                <strong>Profile Status</strong>
                <span>85% Complete</span>
              </div>

              <div className="sb-status-bar">
                <div></div>
              </div>

              <Link to="/profile">
                Complete Profile →
              </Link>

            </div>

          </div>
        </div>
      </section>


      {/* ================= CAREER PATH ================= */}

      <section className="sb-career-path">

        <div className="sb-section-heading">

          <span>FIND YOUR DIRECTION</span>

          <h2>
            What career do you want to build?
          </h2>

          <p>
            Select your target role and see what skills
            and opportunities you should focus on.
          </p>

        </div>

        <div className="sb-role-container">

          <div className="sb-role-buttons">

            {Object.keys(roles).map((role) => (

              <button
                key={role}
                className={
                  selectedRole === role
                    ? "active"
                    : ""
                }
                onClick={() => setSelectedRole(role)}
              >
                {role}
              </button>

            ))}

          </div>

          <div className="sb-role-result">

            <div className="sb-role-main">

              <span>YOUR SELECTED CAREER</span>

              <h3>{selectedRole}</h3>

              <p>
                Focus on these skills to improve your
                chances of getting hired.
              </p>

              <div className="sb-role-skills">

                {currentRole.skills.map((skill) => (

                  <span key={skill}>
                    {skill}
                  </span>

                ))}

              </div>

            </div>

            <div className="sb-role-stats">

              <div>
                <strong>{currentRole.readiness}%</strong>
                <span>Readiness</span>
              </div>

              <div>
                <strong>{currentRole.jobs}</strong>
                <span>Jobs</span>
              </div>

              <div>
                <strong>{currentRole.internships}</strong>
                <span>Internships</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= SKILL EXPLORER ================= */}

      <section className="sb-skill-explorer">

        <div className="sb-section-heading">

          <span>SKILL EXPLORER</span>

          <h2>
            Know your skills. Know your next step.
          </h2>

          <p>
            Explore popular technical skills and discover
            what you can learn next.
          </p>

        </div>

        <div className="sb-skill-layout">

          <div className="sb-skill-list">

            {Object.keys(skillInfo).map((skill) => (

              <button
                key={skill}
                className={
                  selectedSkill === skill
                    ? "active"
                    : ""
                }
                onClick={() => setSelectedSkill(skill)}
              >

                <span>{skill}</span>
                <span>→</span>

              </button>

            ))}

          </div>

          <div className="sb-skill-detail">

            <span className="sb-skill-label">
              SKILL DETAILS
            </span>

            <h3>{selectedSkill}</h3>

            <div className="sb-skill-detail-grid">

              <div>
                <span>Current Level</span>
                <strong>{currentSkill.level}</strong>
              </div>

              <div>
                <span>Related Area</span>
                <strong>{currentSkill.related}</strong>
              </div>

              <div>
                <span>Next Recommendation</span>
                <strong>{currentSkill.recommendation}</strong>
              </div>

            </div>

            {/* CHANGED REGISTER → LOGIN */}
            <Link to="/student-dashboard" className="sb-learn-btn">
  Build This Skill →
</Link>

          </div>

        </div>

      </section>


      {/* ================= HOW IT WORKS ================= */}

      <section className="sb-how-it-works">

        <div className="sb-section-heading">

          <span>HOW SKILLBRIDGE WORKS</span>

          <h2>
            From student to job-ready.
          </h2>

          <p>
            Follow a simple path to build your career.
          </p>

        </div>

        <div className="sb-journey-grid">

          <div className="sb-journey-card">

            <div className="sb-step-number">01</div>
            <div className="sb-step-icon">👤</div>

            <h3>Build Your Profile</h3>

            <p>
              Add your education, skills, projects,
              certificates and career preferences.
            </p>

          </div>

          <div className="sb-journey-card">

            <div className="sb-step-number">02</div>
            <div className="sb-step-icon">📊</div>

            <h3>Assess Your Skills</h3>

            <p>
              Test your knowledge and understand your
              current career readiness.
            </p>

          </div>

          <div className="sb-journey-card">

            <div className="sb-step-number">03</div>
            <div className="sb-step-icon">🔎</div>

            <h3>Discover Opportunities</h3>

            <p>
              Find jobs and internships based on your
              skills and preferred career.
            </p>

          </div>

          <div className="sb-journey-card">

            <div className="sb-step-number">04</div>
            <div className="sb-step-icon">🎯</div>

            <h3>Become Job Ready</h3>

            <p>
              Follow your skill roadmap and close the
              gap between your skills and your dream job.
            </p>

          </div>

        </div>

      </section>


      {/* ================= WHY SKILLBRIDGE ================= */}

      <section className="sb-why">

        <div className="sb-feature-layout">

          <div className="sb-feature-text">

            <span>WHY SKILLBRIDGE?</span>

            <h2>
              Don't just find a job.
              <br />
              Become ready for it.
            </h2>

            <p>
              Most students search for jobs without knowing
              whether they have the required skills.
              SkillBridge changes that.
            </p>

            <div className="sb-feature-list">

              <div>

                <span>✓</span>

                <div>

                  <strong>Career Readiness Score</strong>

                  <p>
                    Understand how prepared you are.
                  </p>

                </div>

              </div>

              <div>

                <span>✓</span>

                <div>

                  <strong>Job Match Percentage</strong>

                  <p>
                    See how well your profile matches a job.
                  </p>

                </div>

              </div>

              <div>

                <span>✓</span>

                <div>

                  <strong>Skill Gap Analysis</strong>

                  <p>
                    Know which skills you are missing.
                  </p>

                </div>

              </div>

              <div>

                <span>✓</span>

                <div>

                  <strong>Personal Skill Roadmap</strong>

                  <p>
                    Get a clear path to improve your skills.
                  </p>

                </div>

              </div>

            </div>

          </div>

          <div className="sb-feature-visual">

            <div className="sb-score-card">

              <div className="sb-score-top">

                <span>Career Readiness</span>
                <span>•••</span>

              </div>

              <div className="sb-big-score">
                78<span>%</span>
              </div>

              <p>
                You're on the right track!
              </p>

              <div className="sb-score-progress">
                <div></div>
              </div>

              <div className="sb-score-items">

                <div>
                  <span>Technical Skills</span>
                  <strong>82%</strong>
                </div>

                <div>
                  <span>Projects</span>
                  <strong>75%</strong>
                </div>

                <div>
                  <span>Certifications</span>
                  <strong>68%</strong>
                </div>

                <div>
                  <span>Profile</span>
                  <strong>90%</strong>
                </div>

              </div>

            </div>

            <div className="sb-floating-card">

              <span>🎯</span>

              <div>

                <strong>92% Job Match</strong>
                <small>Java Developer</small>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= OPPORTUNITIES ================= */}

      <section className="sb-opportunities">

        <div className="sb-opportunity-heading">

          <div>

            <span>OPPORTUNITIES</span>

            <h2>
              Start your career journey.
            </h2>

            <p>
              Explore jobs and internships that match
              your career goals.
            </p>

          </div>

          <Link to="/jobs">
            View All Opportunities →
          </Link>

        </div>

        <div className="sb-opportunity-grid">

          <div className="sb-opportunity-card">

            <span className="sb-opportunity-type">
              FULL TIME
            </span>

            <h3>Java Full Stack Developer</h3>

            <p>Tech Solutions Pvt. Ltd.</p>

            <div className="sb-opportunity-meta">

              <span>📍 Pune</span>
              <span>💼 Full Time</span>

            </div>

            <div className="sb-match">

              <span>Job Match</span>
              <strong>92%</strong>

            </div>

            <Link to="/jobs">
              View Job →
            </Link>

          </div>


          <div className="sb-opportunity-card">

            <span className="sb-opportunity-type internship">
              INTERNSHIP
            </span>

            <h3>Frontend Developer Intern</h3>

            <p>Innovate Labs</p>

            <div className="sb-opportunity-meta">

              <span>📍 Pune</span>
              <span>💼 Internship</span>

            </div>

            <div className="sb-match">

              <span>Job Match</span>
              <strong>87%</strong>

            </div>

            <Link to="/internships">
              View Internship →
            </Link>

          </div>


          <div className="sb-opportunity-card">

            <span className="sb-opportunity-type">
              FULL TIME
            </span>

            <h3>Backend Java Developer</h3>

            <p>CodeCraft Technologies</p>

            <div className="sb-opportunity-meta">

              <span>📍 Bengaluru</span>
              <span>💼 Full Time</span>

            </div>

            <div className="sb-match">

              <span>Job Match</span>
              <strong>81%</strong>

            </div>

            <Link to="/jobs">
              View Job →
            </Link>

          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}

      <section className="sb-final-cta">

        <div>

          <span>READY TO START?</span>

          <h2>
            Your career starts with
            <br />
            one step.
          </h2>

          <p>
            Build your profile. Improve your skills.
            Find your opportunity.
          </p>

        </div>

        <div className="sb-cta-buttons">

          {/* CHANGED REGISTER → LOGIN */}
          <Link to="/profile">
  Create Your Profile →
</Link>

          <Link to="/jobs">
            Explore Jobs
          </Link>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="sb-footer">

        <div className="sb-footer-grid">

          <div className="sb-footer-brand">

            <h2>SkillBridge</h2>

            <p>
              Helping students build skills,
              discover opportunities and become
              career-ready.
            </p>

          </div>

          <div>

            <h4>Platform</h4>

            <Link to="/jobs">Jobs</Link>
            <Link to="/internships">Internships</Link>
            <Link to="/profile">Profile</Link>

          </div>

          <div>

            <h4>Career</h4>

            <a href="#skills">Skills</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#why-skillbridge">Why SkillBridge</a>

          </div>

          <div>

            <h4>Account</h4>

            <Link to="/login">Login</Link>

          </div>

        </div>

        <div className="sb-footer-bottom">

          <span>
            © 2026 SkillBridge. All rights reserved.
          </span>

          <span>
            Build Skills • Build Your Career
          </span>

        </div>

      </footer>

    </div>
  );
}

export default Home;