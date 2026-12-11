import React, { useEffect, useState } from "react";
import "./CompetitionRegistration.css";

const CompetitionRegistration = ({
  competition,
  onClose,
  onSuccess,
}) => {
  const [coverLetter, setCoverLetter] = useState("");
const [resume, setResume] = useState("");
  const [loading, setLoading] = useState(false);

const [studentProfile, setStudentProfile] = useState(null);
const [profileLoading, setProfileLoading] = useState(true);

useEffect(() => {
  const fetchStudentProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setProfileLoading(false);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/student/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok && data.success && data.profile) {
  setStudentProfile(data.profile);

  if (data.profile.resume) {
    setResume(data.profile.resume);
  }
}
    } catch (error) {
      console.error("Student profile fetch error:", error);
    } finally {
      setProfileLoading(false);
    }
  };

  fetchStudentProfile();
}, []);

  if (!competition) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login to register.");
        return;
      }

      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/competition-applications",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            competitionId: competition._id,
            coverLetter,
            resume,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Failed to submit application"
        );
      }

      alert(
        "Competition registration submitted successfully!"
      );

      if (onSuccess) {
        onSuccess(data.application);
      }

      onClose();
    } catch (error) {
      console.error(
        "Competition registration error:",
        error
      );

      alert(
        error.message ||
          "Unable to submit registration."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="competition-registration-overlay">
      <div className="competition-registration-modal">

        <button
          type="button"
          className="competition-registration-close"
          onClick={onClose}
        >
          ×
        </button>

        <div className="competition-registration-header">
          <span className="competition-registration-category">
            {competition.category}
          </span>

          <h2>Register for Competition</h2>

          <p>
            {competition.title}
          </p>
        </div>

      <form onSubmit={handleSubmit}>

  <div className="competition-registration-student-info">
    <h3>Student Information</h3>

    {profileLoading ? (
      <p>Loading profile...</p>
    ) : (
      <div className="competition-registration-info-grid">

        <div>
          <span>Full Name</span>
          <strong>{studentProfile?.name || "Not available"}</strong>
        </div>

        <div>
          <span>Email</span>
          <strong>{studentProfile?.email || "Not available"}</strong>
        </div>

        <div>
          <span>Phone</span>
          <strong>{studentProfile?.phone || "Not available"}</strong>
        </div>

        <div>
          <span>College</span>
          <strong>{studentProfile?.college || "Not available"}</strong>
        </div>

        <div>
          <span>Degree</span>
          <strong>{studentProfile?.degree || "Not available"}</strong>
        </div>

        <div>
          <span>Branch</span>
          <strong>{studentProfile?.branch || "Not available"}</strong>
        </div>

        <div>
          <span>Graduation Year</span>
          <strong>{studentProfile?.graduationYear || "Not available"}</strong>
        </div>

        <div>
          <span>CGPA</span>
          <strong>{studentProfile?.cgpa || "Not available"}</strong>
        </div>

        <div className="competition-registration-full-width">
          <span>Skills</span>
          <strong>
            {studentProfile?.skills?.length
              ? studentProfile.skills.join(", ")
              : "Not available"}
          </strong>
        </div>

        <div className="competition-registration-full-width">
          <span>Preferred Role</span>
          <strong>{studentProfile?.preferredRole || "Not available"}</strong>
        </div>

        <div className="competition-registration-full-width">
          <span>Preferred Location</span>
          <strong>
            {studentProfile?.preferredLocation || "Not available"}
          </strong>
        </div>

        <div className="competition-registration-full-width">
          <span>Work Mode</span>
          <strong>{studentProfile?.workMode || "Not available"}</strong>
        </div>

      </div>
    )}
  </div>

  <div className="competition-registration-group">
    <label>
      Cover Letter
    </label>

            <textarea
              value={coverLetter}
              onChange={(e) =>
                setCoverLetter(e.target.value)
              }
              placeholder="Why do you want to participate in this competition?"
              rows="5"
            />
          </div>

          <div className="competition-registration-group">
            <label>
              Resume
            </label>
<input
  type="text"
  value={resume}
  readOnly
  placeholder="Resume not available in profile"
/>
          </div>

          <div className="competition-registration-actions">

            <button
              type="button"
              className="competition-registration-cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="competition-registration-submit"
              disabled={loading}
            >
              {loading
                ? "Submitting..."
                : "Submit Registration"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default CompetitionRegistration;