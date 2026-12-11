import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CompanyPostJob.css";

function CompanyPostJob() {
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    location: "",
    type: "Full Time",
    experience: "",
    salary: "",
    skills: "",
    description: "",
  });

  const handleChange = (e) => {
    setJob({
      ...job,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !job.title ||
      !job.location ||
      !job.experience ||
      !job.skills ||
      !job.description
    ) {
      alert("Please fill all required fields.");
      return;
    }

    alert("Job posted successfully!");

    navigate("/company-dashboard");
  };

  return (
    <div className="company-post-page">

      <div className="company-post-header">
        <div>
          <span>POST A JOB</span>
          <h1>Create a New Job Opportunity</h1>
          <p>
            Find the right students for your company.
          </p>
        </div>

        <Link to="/company-dashboard">
          ← Dashboard
        </Link>
      </div>

      <form
        className="company-post-form"
        onSubmit={handleSubmit}
      >

        <div className="company-post-section">
          <h2>Job Information</h2>

          <div className="company-post-grid">

            <div className="company-form-group">
              <label>Job Title *</label>
              <input
                type="text"
                name="title"
                placeholder="e.g. Java Full Stack Developer"
                value={job.title}
                onChange={handleChange}
              />
            </div>

            <div className="company-form-group">
              <label>Location *</label>
              <input
                type="text"
                name="location"
                placeholder="e.g. Pune"
                value={job.location}
                onChange={handleChange}
              />
            </div>

            <div className="company-form-group">
              <label>Job Type</label>
              <select
                name="type"
                value={job.type}
                onChange={handleChange}
              >
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Contract</option>
              </select>
            </div>

            <div className="company-form-group">
              <label>Experience Required *</label>
              <input
                type="text"
                name="experience"
                placeholder="e.g. 0-2 Years"
                value={job.experience}
                onChange={handleChange}
              />
            </div>

            <div className="company-form-group">
              <label>Salary</label>
              <input
                type="text"
                name="salary"
                placeholder="e.g. ₹4 - ₹7 LPA"
                value={job.salary}
                onChange={handleChange}
              />
            </div>

            <div className="company-form-group">
              <label>Required Skills *</label>
              <input
                type="text"
                name="skills"
                placeholder="Java, Spring Boot, React, SQL"
                value={job.skills}
                onChange={handleChange}
              />
            </div>

          </div>
        </div>

        <div className="company-post-section">

          <h2>Job Description</h2>

          <div className="company-form-group">
            <label>Description *</label>

            <textarea
              name="description"
              placeholder="Describe the job responsibilities and requirements..."
              value={job.description}
              onChange={handleChange}
            />
          </div>

        </div>

        <div className="company-post-buttons">

          <Link to="/company-dashboard">
            Cancel
          </Link>

          <button type="submit">
            Post Job →
          </button>

        </div>

      </form>

    </div>
  );
}

export default CompanyPostJob;