import React from "react";
import "./CompetitionCard.css";

const CompetitionCard = ({
  competition,
  isSaved,
  onSave,
  onDetails,
  onRegister,
}) => {
  return (
    <div className="competition-card">

      {/* TOP */}
      <div className="competition-card-top">

        <div className="competition-icon">
          {competition.category === "Hackathon" && "💻"}
          {competition.category === "Ideathon" && "💡"}
          {competition.category === "Coding" && "⌨️"}
          {competition.category === "DSA" && "🧠"}
          {competition.category === "AI / ML" && "🤖"}
          {competition.category === "Data Science" && "📊"}
          {competition.category === "Web Development" && "🌐"}
          {competition.category === "App Development" && "📱"}
          {competition.category === "Cybersecurity / CTF" && "🔐"}
          {competition.category === "Cloud / DevOps" && "☁️"}
          {competition.category === "Open Source" && "🌍"}
          {competition.category === "Innovation" && "🚀"}
          {competition.category === "Startup" && "🏢"}
          {competition.category === "Case Study" && "📑"}
          {competition.category === "UI/UX" && "🎨"}
          {competition.category === "Project Competition" && "🏆"}
        </div>

        <button
          className={
            isSaved
              ? "save-competition saved"
              : "save-competition"
          }
          onClick={() => onSave(competition.id)}
          aria-label={
            isSaved
              ? "Unsave competition"
              : "Save competition"
          }
        >
          {isSaved ? "♥" : "♡"}
        </button>

      </div>

      {/* TITLE */}
      <h3 className="competition-card-title">
        {competition.category}
      </h3>

      {/* ORGANIZER */}
      <div className="competition-organizer">
        {competition.organizer}
      </div>

      {/* LOCATION */}
      <div className="competition-location">
        <span>📍</span>
        <span>{competition.location}</span>
      </div>

      {/* MODE + ELIGIBILITY */}
      <div className="competition-meta">

        <div className="competition-meta-item">
         
          <span>{competition.mode}</span>
        </div>

        <div className="competition-meta-item">
          <span>🎓</span>
          <span>
            College Students and Recent Graduates
          </span>
        </div>

      </div>

      {/* PRIZE */}
      <div className="competition-prize">
        <span>🏆</span>
        <strong>
          {competition.prize || "Exciting Prizes"}
        </strong>
      </div>

      {/* SKILLS */}
      <div className="competition-skills">
        {competition.skills?.slice(0, 3).map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>

      {/* DESCRIPTION */}
      <p className="competition-description">
        {competition.description ||
          `Participate in this ${competition.category} competition, build practical skills, solve real-world problems and strengthen your career profile.`}
      </p>

      {/* BUTTONS */}
     <div className="competition-card-actions">

  <button
    type="button"
    className="competition-details-button"
    onClick={() => onDetails(competition)}
  >
    View Details
  </button>

  <button
    type="button"
    className="competition-register-button"
    onClick={() => {
  console.log("REGISTER CLICKED:", competition);
  console.log("onRegister VALUE:", onRegister);
  onRegister?.(competition);
}}
  >
    Register Now
  </button>

</div>

    </div>
  );
};

export default CompetitionCard;