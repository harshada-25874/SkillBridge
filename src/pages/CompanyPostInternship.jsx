import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./CompanyPostInternship.css";

function CompanyPostInternship() {
  const navigate = useNavigate();

  const [internship, setInternship] = useState({
    title: "",
    location: "",
    mode: "Hybrid",
    duration: "",
    stipend: "",
    skills: "",
    description: "",
  });

  const handleChange = (e) => {
    setInternship({
      ...internship,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !internship.title ||
      !internship.location ||
      !internship.duration ||
      !internship.skills ||
      !internship.description
    ) {
      alert("Please fill all required fields.");
      return;
    }

    alert("Internship posted successfully!");

    navigate("/company-dashboard");
  };

  return (
    <div className="company-post-page">

      <div className="company-post-header">
        <div>
          <span>POST AN INTERNSHIP</span>

          <h1>Create a New Internship</h1>

          <p>
            Give students an opportunity to gain practical experience.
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

          <h2>Internship Information</h2>

          <div className="company-post-grid">

            <div className="company-form-group">
              <label>Internship Title *</label>

              <input
                type="text"
                name="title"
                placeholder="e.g. Frontend Developer Intern"
                value={internship.title}
                onChange={handleChange}
              />
            </div>


            <div className="company-form-group">
              <label>Location *</label>

              <input
                type="text"
                name="location"
                placeholder="e.g. Pune"
                value={internship.location}
                onChange={handleChange}
              />
            </div>


            <div className="company-form-group">
              <label>Work Mode</label>

              <select
                name="mode"
                value={internship.mode}
                onChange={handleChange}
              >
                <option>Hybrid</option>
                <option>On-site</option>
                <option>Remote</option>
              </select>
            </div>


            <div className="company-form-group">
              <label>Duration *</label>

              <input
                type="text"
                name="duration"
                placeholder="e.g. 3 Months"
                value={internship.duration}
                onChange={handleChange}
              />
            </div>


            <div className="company-form-group">
              <label>Stipend</label>

              <input
                type="text"
                name="stipend"
                placeholder="e.g. ₹10,000 / month"
                value={internship.stipend}
                onChange={handleChange}
              />
            </div>


            <div className="company-form-group">
              <label>Required Skills *</label>

              <input
                type="text"
                name="skills"
                placeholder="React, JavaScript, HTML, CSS"
                value={internship.skills}
                onChange={handleChange}
              />
            </div>

          </div>
        </div>


        <div className="company-post-section">

          <h2>Internship Description</h2>

          <div className="company-form-group">

            <label>Description *</label>

            <textarea
              name="description"
              placeholder="Describe the internship responsibilities and requirements..."
              value={internship.description}
              onChange={handleChange}
            />

          </div>

        </div>


        <div className="company-post-buttons">

          <Link to="/company-dashboard">
            Cancel
          </Link>

          <button type="submit">
            Post Internship →
          </button>

        </div>

      </form>

    </div>
  );
}

export default CompanyPostInternship;