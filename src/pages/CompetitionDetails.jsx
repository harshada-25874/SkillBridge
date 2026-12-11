import React from "react";
import "./CompetitionDetails.css";

const CompetitionDetails = ({
  competition,
  onClose,
}) => {
  if (!competition) {
    return null;
  }

  return (
    <div className="competition-modal-overlay">

      <div className="competition-modal">

        <button
          className="competition-modal-close"
          onClick={onClose}
        >
          ×
        </button>

        <span className="competition-modal-category">
          {competition.category}
        </span>

        <h2>
          {competition.title}
        </h2>

        <p className="competition-modal-organizer">
          Organized by {competition.organizer}
        </p>

        <div className="competition-detail-grid">

          <div>
            <strong>Deadline</strong>
            <span>{competition.deadline}</span>
          </div>

          <div>
            <strong>Date</strong>
            <span>{competition.date}</span>
          </div>

          <div>
            <strong>Mode</strong>
            <span>{competition.mode}</span>
          </div>

          <div>
            <strong>Location</strong>
            <span>{competition.location}</span>
          </div>

          <div>
            <strong>Prize</strong>
            <span>{competition.prize}</span>
          </div>

          <div>
            <strong>Team Size</strong>
            <span>{competition.teamSize}</span>
          </div>

          <div>
            <strong>Level</strong>
            <span>{competition.level}</span>
          </div>

          <div>
            <strong>Eligibility</strong>
            <span>{competition.eligibility}</span>
          </div>

        </div>

        <div className="competition-detail-section">

          <h3>
            About Competition
          </h3>

          <p>
            {competition.description}
          </p>

        </div>

        <div className="competition-detail-section">

          <h3>
            Skills You Can Develop
          </h3>

          <div className="detail-skills">

            {competition.skills.map((skill) => (
              <span key={skill}>
                {skill}
              </span>
            ))}

          </div>

        </div>

        <a
  href={competition.registrationUrl}
  target="_blank"
  rel="noopener noreferrer"
  className="visit-competition-button"
>
  Visit Competition
</a>

      </div>

    </div>
  );
};

export default CompetitionDetails;