import { useEffect, useMemo, useState } from "react";
import "./Internships.css";

/* =========================================================
   OTHER OPTIONS
   ========================================================= */

const workModes = ["Remote", "Hybrid", "On-site"];

const durations = [
  "1 Month",
  "2 Months",
  "3 Months",
  "4 Months",
  "6 Months",
];

/* =========================================================
   COMPONENT
   ========================================================= */

function Internships() {
  const [internships, setInternships] = useState([]);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [workMode, setWorkMode] = useState("");
  const [duration, setDuration] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [saved, setSaved] = useState(() => {
    try {
      return (
        JSON.parse(
          localStorage.getItem("skillbridge_saved_internships")
        ) || []
      );
    } catch {
      return [];
    }
  });

  const [showSaved, setShowSaved] = useState(false);

  const [selectedInternship, setSelectedInternship] =
    useState(null);

  const [applyInternship, setApplyInternship] =
    useState(null);

  const [application, setApplication] = useState({
    name: "",
    email: "",
    phone: "",
    resume: "",
    coverLetter: "",
  });

  const [applicationMessage, setApplicationMessage] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  /* =====================================================
     FETCH INTERNSHIPS FROM MONGODB
     ===================================================== */

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setLoading(true);
        setLoadError("");

        const response = await fetch(
          "http://localhost:5000/api/internships"
        );

        
        const contentType =
          response.headers.get("content-type") || "";

        let data;

        if (contentType.includes("application/json")) {
          data = await response.json();
        } else {
          const text = await response.text();

          data = {
            message: text || "Invalid server response",
          };
        }

        if (!response.ok) {
          throw new Error(
            data.message ||
              "Unable to fetch internships."
          );
        }

        const backendInternships =
          (data.internships || []).map((internship) => ({
            /* -----------------------------------------
               REAL MONGODB ID
               ----------------------------------------- */

            id: internship._id,

            backendId: internship._id,

            /* -----------------------------------------
               BASIC INFORMATION
               ----------------------------------------- */

            title: internship.title,

            company: internship.company,

            description: internship.description,

            location: internship.location,

            country: internship.country,

            /* -----------------------------------------
               INTERNSHIP INFORMATION
               ----------------------------------------- */

            workMode: internship.workMode,

            duration: internship.duration,

            stipend:
              internship.stipend || "Unpaid",

            /* -----------------------------------------
               SKILLS
               ----------------------------------------- */

            skills: internship.skills || [],

            /* -----------------------------------------
               RESPONSIBILITIES
               ----------------------------------------- */

            responsibilities:
              internship.responsibilities || [],

            /* -----------------------------------------
               REQUIREMENTS

               Your MongoDB Internship model does not
               currently contain requirements, so we keep
               the same frontend requirements.
               ----------------------------------------- */

            requirements: [
              "Basic programming knowledge",
              "Good problem-solving skills",
              "Willingness to learn",
              "Basic knowledge of relevant technologies",
            ],
          }));

        setInternships(backendInternships);

      } catch (error) {
        console.error(
          "Fetch internships error:",
          error
        );

        setLoadError(
          "Unable to load internships from SkillBridge server."
        );

      } finally {
        setLoading(false);
      }
    };

    fetchInternships();
  }, []);

  /* =====================================================
     SAVE DATA
     ===================================================== */

  useEffect(() => {
    localStorage.setItem(
      "skillbridge_saved_internships",
      JSON.stringify(saved)
    );
  }, [saved]);

  /* =====================================================
     FILTER INTERNSHIPS
     ===================================================== */

  const filteredInternships = useMemo(() => {
    const searchText = search
      .toLowerCase()
      .trim();

    const locationText = location
      .toLowerCase()
      .trim();

    return internships.filter((internship) => {
      const searchableText = [
        internship.title,
        internship.company,
        internship.location,
        internship.country,
        internship.workMode,
        internship.duration,
        internship.stipend,
        ...(internship.skills || []),
      ]
        .join(" ")
        .toLowerCase();

      /* -----------------------------------------------
         SEARCH
         ----------------------------------------------- */

      const matchesSearch =
        searchText === "" ||
        searchableText.includes(searchText);

      /* -----------------------------------------------
         LOCATION
         ----------------------------------------------- */

      const matchesLocation =
        locationText === "" ||
        internship.location
          .toLowerCase()
          .includes(locationText) ||
        internship.country
          .toLowerCase()
          .includes(locationText);

      /* -----------------------------------------------
         WORK MODE
         ----------------------------------------------- */

      const matchesWorkMode =
        workMode === "" ||
        internship.workMode === workMode;

      /* -----------------------------------------------
         DURATION
         ----------------------------------------------- */

      const matchesDuration =
        duration === "" ||
        internship.duration === duration;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesWorkMode &&
        matchesDuration
      );
    });
  }, [
    internships,
    search,
    location,
    workMode,
    duration,
  ]);

  /* =====================================================
     SAVE / UNSAVE
     ===================================================== */

  const toggleSave = (id) => {
    setSaved((previous) => {
      if (previous.includes(id)) {
        return previous.filter(
          (item) => item !== id
        );
      }

      return [...previous, id];
    });
  };

  /* =====================================================
     SAVED INTERNSHIPS
     ===================================================== */

  const savedInternships = useMemo(() => {
    return internships.filter((internship) =>
      saved.includes(internship.id)
    );
  }, [internships, saved]);

  /* =====================================================
     APPLY MODAL
     ===================================================== */

  const openApply = (internship) => {
    setApplyInternship(internship);

    setApplication({
      name: "",
      email: "",
      phone: "",
      resume: "",
      coverLetter: "",
    });

    setApplicationMessage("");

    setIsSubmitting(false);
  };

  /* =====================================================
     APPLICATION INPUT CHANGE
     ===================================================== */

  const handleApplicationChange = (e) => {
    const { name, value } = e.target;

    setApplication((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =====================================================
     SUBMIT APPLICATION
     ===================================================== */

  const submitApplication = async (e) => {
    e.preventDefault();

    setApplicationMessage("");

    /* -----------------------------------------------
       FRONTEND VALIDATION
       ----------------------------------------------- */

    if (
      !application.name.trim() ||
      !application.email.trim() ||
      !application.phone.trim()
    ) {
      setApplicationMessage(
        "Please fill all required fields."
      );

      return;
    }

    if (!application.email.includes("@")) {
      setApplicationMessage(
        "Please enter a valid email address."
      );

      return;
    }

    /* -----------------------------------------------
       CHECK LOGIN
       ----------------------------------------------- */

    const token =
      localStorage.getItem("token");

    const userType =
      localStorage.getItem("userType");

    if (!token || userType !== "student") {
      setApplicationMessage(
        "Please login as a student to apply for an internship."
      );

      return;
    }

    /* -----------------------------------------------
       CHECK MONGODB INTERNSHIP ID
       ----------------------------------------------- */

    if (!applyInternship?.backendId) {
      setApplicationMessage(
        "Internship information is missing. Please refresh the page and try again."
      );

      return;
    }

    try {
      setIsSubmitting(true);

      /* -----------------------------------------------
         SEND APPLICATION TO BACKEND
         ----------------------------------------------- */

      const response = await fetch(
        "http://localhost:5000/api/internship-applications",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            internshipId:
              applyInternship.backendId,

            coverLetter:
              application.coverLetter,

            resume:
              application.resume,
          }),
        }
      );

      /* -----------------------------------------------
         READ RESPONSE SAFELY
         ----------------------------------------------- */

      const contentType =
        response.headers.get("content-type") ||
        "";

      let data;

      if (
        contentType.includes(
          "application/json"
        )
      ) {
        data = await response.json();
      } else {
        const text = await response.text();

        data = {
          message:
            text ||
            "Unexpected server response.",
        };
      }

      /* -----------------------------------------------
         BACKEND ERROR
         ----------------------------------------------- */

      if (!response.ok) {
        setApplicationMessage(
          data.message ||
            "Unable to submit application."
        );

        setIsSubmitting(false);

        return;
      }

      /* -----------------------------------------------
         SUCCESS
         ----------------------------------------------- */

      setApplicationMessage(
        "Application submitted successfully! 🎉"
      );

      /* -----------------------------------------------
         SAVE LOCAL APPLICATION RECORD
         ----------------------------------------------- */

      let oldApplications = [];

      try {
        oldApplications = JSON.parse(
          localStorage.getItem(
            "skillbridge_internship_applications"
          ) || "[]"
        );
      } catch {
        oldApplications = [];
      }

      const newApplication = {
        id:
          data.application?._id ||
          Date.now(),

        internshipId:
          applyInternship.id,

        backendInternshipId:
          applyInternship.backendId,

        internshipTitle:
          applyInternship.title,

        company:
          applyInternship.company,

        location:
          applyInternship.location,

        country:
          applyInternship.country,

        ...application,

        status:
          data.application?.status ||
          "Applied",

        appliedAt:
          new Date().toLocaleDateString(),
      };

      localStorage.setItem(
        "skillbridge_internship_applications",
        JSON.stringify([
          ...oldApplications,
          newApplication,
        ])
      );

      /* -----------------------------------------------
         CLOSE MODAL AFTER SUCCESS
         ----------------------------------------------- */

      setTimeout(() => {
        setApplyInternship(null);
        setIsSubmitting(false);
      }, 1500);

    } catch (error) {
      console.error(
        "Internship application error:",
        error
      );

      setApplicationMessage(
        "Unable to connect to SkillBridge server."
      );

      setIsSubmitting(false);
    }
  };

  /* =====================================================
     CLEAR FILTERS
     ===================================================== */

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setWorkMode("");
    setDuration("");
  };

  /* =====================================================
     DISPLAY INTERNSHIPS
     ===================================================== */

  const displayedInternships = showSaved
    ? savedInternships
    : filteredInternships;

  /* =====================================================
     RETURN
     ===================================================== */

  return (
    <div className="internships-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <div className="internships-header">

        <div>

          <span className="internships-badge">
            🌎 GLOBAL OPPORTUNITIES
          </span>

          <h1>
            Find Your Perfect Internship
          </h1>

          <p>
            Explore internship opportunities from
            companies around the world and build your
            career with SkillBridge.
          </p>

        </div>

        <div className="internship-total">

          <strong>
            {internships.length}+
          </strong>

          <span>
            Internships
          </span>

        </div>

      </div>

      {/* =================================================
          SEARCH AREA
          ================================================= */}

      <div className="internship-search-box">

        <div className="search-field">

          <label>
            🔎 Search
          </label>

          <input
            type="text"
            placeholder="Job title, company or skill"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <div className="search-field">

          <label>
            📍 Location
          </label>

          <input
            type="text"
            placeholder="City or country"
            value={location}
            onChange={(e) =>
              setLocation(e.target.value)
            }
          />

        </div>

        <div className="search-field">

          <label>
            💼 Work Mode
          </label>

          <select
            value={workMode}
            onChange={(e) =>
              setWorkMode(e.target.value)
            }
          >

            <option value="">
              All Work Modes
            </option>

            {workModes.map((mode) => (
              <option
                key={mode}
                value={mode}
              >
                {mode}
              </option>
            ))}

          </select>

        </div>

        <div className="search-field">

          <label>
            ⏱ Duration
          </label>

          <select
            value={duration}
            onChange={(e) =>
              setDuration(e.target.value)
            }
          >

            <option value="">
              All Durations
            </option>

            {durations.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}

          </select>

        </div>

        <button
          className="clear-filter-btn"
          onClick={clearFilters}
        >
          Clear
        </button>

      </div>

      {/* =================================================
          SAVED INTERNSHIP TOOLBAR
          ================================================= */}

      <div className="saved-internship-toolbar">

        {!showSaved ? (

          <button
            className="saved-toggle-btn"
            onClick={() =>
              setShowSaved(true)
            }
          >

            <span className="saved-heart">
              ♥
            </span>

            <span>
              Saved Internships
            </span>

            <span className="saved-count">
              {saved.length}
            </span>

            <span className="saved-arrow">
              →
            </span>

          </button>

        ) : (

          <button
            className="back-all-btn"
            onClick={() =>
              setShowSaved(false)
            }
          >

            <span className="back-arrow">
              ←
            </span>

            <span>
              Back to All Internships
            </span>

          </button>

        )}

      </div>

      {/* =================================================
          INTERNSHIP CARDS
          ================================================= */}

      {loading ? (

        <div className="no-internships">

          <div>
            ⏳
          </div>

          <h2>
            Loading internships...
          </h2>

          <p>
            Please wait while SkillBridge loads
            internship opportunities.
          </p>

        </div>

      ) : loadError ? (

        <div className="no-internships">

          <div>
            ⚠️
          </div>

          <h2>
            Unable to load internships
          </h2>

          <p>
            {loadError}
          </p>

          <button
            onClick={() =>
              window.location.reload()
            }
          >
            Retry
          </button>

        </div>

      ) : displayedInternships.length > 0 ? (

        <div className="internship-grid">

          {displayedInternships.map(
            (internship) => {

              const isSaved =
                saved.includes(
                  internship.id
                );

              return (

                <div
                  className="internship-card"
                  key={internship.id}
                >

                  <div className="internship-card-top">

                    <div className="company-logo">

                      {internship.company
                        .charAt(0)
                        .toUpperCase()}

                    </div>

                    <button
                      className={`save-btn ${
                        isSaved
                          ? "saved"
                          : ""
                      }`}
                      onClick={() =>
                        toggleSave(
                          internship.id
                        )
                      }
                    >
                      {isSaved
                        ? "♥"
                        : "♡"}
                    </button>

                  </div>

                  <h2>
                    {internship.title}
                  </h2>

                  <p className="company-name">
                    {internship.company}
                  </p>

                  <div className="internship-location">

                    📍{" "}
                    {internship.location},{" "}
                    {internship.country}

                  </div>

                  <div className="internship-tags">

                    <span>
                      💼{" "}
                      {internship.workMode}
                    </span>

                    <span>
                      ⏱{" "}
                      {internship.duration}
                    </span>

                  </div>

                  <div className="internship-stipend">

                    💰{" "}
                    {internship.stipend}

                  </div>

                  <div className="skill-tags">

                    {internship.skills.map(
                      (skill) => (

                        <span key={skill}>
                          {skill}
                        </span>

                      )
                    )}

                  </div>

                  <p className="internship-description">

                    {internship.description}

                  </p>

                  <div className="internship-actions">

                    <button
                      className="details-btn"
                      onClick={() =>
                        setSelectedInternship(
                          internship
                        )
                      }
                    >
                      View Details
                    </button>

                    <button
                      className="apply-btn"
                      onClick={() =>
                        openApply(
                          internship
                        )
                      }
                    >
                      Apply Now
                    </button>

                  </div>

                </div>

              );
            }
          )}

        </div>

      ) : (

        <div className="no-internships">

          <div>
            🔍
          </div>

          <h2>
            No internships found
          </h2>

          <p>
            Try another job title, skill,
            city or country.
          </p>

          <button
            onClick={clearFilters}
          >
            Clear Filters
          </button>

        </div>

      )}

      {/* =================================================
          DETAILS MODAL
          ================================================= */}

      {selectedInternship && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedInternship(null)
          }
        >

          <div
            className="internship-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setSelectedInternship(null)
              }
            >
              ×
            </button>

            <div className="modal-company-logo">

              {selectedInternship.company
                .charAt(0)
                .toUpperCase()}

            </div>

            <h2>
              {selectedInternship.title}
            </h2>

            <h3>
              {selectedInternship.company}
            </h3>

            <p>
              📍{" "}
              {selectedInternship.location},{" "}
              {selectedInternship.country}
            </p>

            <div className="modal-info-grid">

              <div>

                <strong>
                  Work Mode
                </strong>

                <span>
                  {selectedInternship.workMode}
                </span>

              </div>

              <div>

                <strong>
                  Duration
                </strong>

                <span>
                  {selectedInternship.duration}
                </span>

              </div>

              <div>

                <strong>
                  Stipend
                </strong>

                <span>
                  {selectedInternship.stipend}
                </span>

              </div>

            </div>

            <h4>
              About Internship
            </h4>

            <p>
              {selectedInternship.description}
            </p>

            <h4>
              Responsibilities
            </h4>

            <ul>

              {selectedInternship.responsibilities.map(
                (item) => (

                  <li key={item}>
                    {item}
                  </li>

                )
              )}

            </ul>

            <h4>
              Requirements
            </h4>

            <ul>

              {selectedInternship.requirements.map(
                (item) => (

                  <li key={item}>
                    {item}
                  </li>

                )
              )}

            </ul>

            <h4>
              Required Skills
            </h4>

            <div className="modal-skills">

              {selectedInternship.skills.map(
                (skill) => (

                  <span key={skill}>
                    {skill}
                  </span>

                )
              )}

            </div>

            <button
              className="modal-apply-btn"
              onClick={() => {

                setSelectedInternship(
                  null
                );

                openApply(
                  selectedInternship
                );

              }}
            >
              Apply Now
            </button>

          </div>

        </div>

      )}

      {/* =================================================
          APPLICATION MODAL
          ================================================= */}

      {applyInternship && (

        <div
          className="modal-overlay"
          onClick={() =>
            setApplyInternship(null)
          }
        >

          <div
            className="application-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setApplyInternship(null)
              }
            >
              ×
            </button>

            <h2>
              Apply for Internship
            </h2>

            <p className="apply-company">

              {applyInternship.title}

              <br />

              <strong>
                {applyInternship.company}
              </strong>

            </p>

            <form
              onSubmit={
                submitApplication
              }
            >

              <div className="application-field">

                <label>
                  Full Name *
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={
                    application.name
                  }
                  onChange={
                    handleApplicationChange
                  }
                />

              </div>

              <div className="application-field">

                <label>
                  Email *
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={
                    application.email
                  }
                  onChange={
                    handleApplicationChange
                  }
                />

              </div>

              <div className="application-field">

                <label>
                  Phone *
                </label>

                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={
                    application.phone
                  }
                  onChange={
                    handleApplicationChange
                  }
                />

              </div>

              <div className="application-field">

                <label>
                  Resume Link
                </label>

                <input
                  type="text"
                  name="resume"
                  placeholder="Paste your resume link"
                  value={
                    application.resume
                  }
                  onChange={
                    handleApplicationChange
                  }
                />

              </div>

              <div className="application-field">

                <label>
                  Cover Letter
                </label>

                <textarea
                  name="coverLetter"
                  rows="5"
                  placeholder="Tell the company why you are suitable..."
                  value={
                    application.coverLetter
                  }
                  onChange={
                    handleApplicationChange
                  }
                />

              </div>

              {applicationMessage && (

                <div
                  className={`application-message ${
                    applicationMessage.includes(
                      "successfully"
                    )
                      ? "success"
                      : "error"
                  }`}
                >
                  {applicationMessage}
                </div>

              )}

              <button
                type="submit"
                className="submit-application-btn"
                disabled={isSubmitting}
              >

                {isSubmitting
                  ? "Submitting..."
                  : "Submit Application"}

              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default Internships;