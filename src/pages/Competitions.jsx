import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import "./Competitions.css";



import CompetitionFilters from "./CompetitionFilters";
import CompetitionCard from "./CompetitionCard";
import CompetitionDetails from "./CompetitionDetails";
import CompetitionRegistration from "./CompetitionRegistration";

const Competitions = () => {

  const [search, setSearch] = useState("");
  const [competitionsData, setCompetitionsData] = useState([]);
const [loading, setLoading] = useState(true);

  const [
  selectedCategory,
  setSelectedCategory,
] = useState("All");

  const [mode, setMode] =
    useState("All");

  const [location, setLocation] =
    useState("All");

  const [
  savedCompetitions,
  setSavedCompetitions,
] = useState([]);

const [
  selectedCompetition,
  setSelectedCompetition,
] = useState(null);

const [
  registrationCompetition,
  setRegistrationCompetition,
] = useState(null);


  const [showSaved, setShowSaved] = useState(false);

  useEffect(() => {
  const fetchCompetitions = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/competitions"
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to fetch competitions"
        );
      }

      setCompetitionsData(data.competitions || []);
    } catch (error) {
      console.error(
        "Competition fetch error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

  fetchCompetitions();
}, []);

useEffect(() => {
  const fetchSavedCompetitions = async () => {
    try {
      const token =
        localStorage.getItem("token");

      if (!token) {
        setSavedCompetitions([]);
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/saved-competitions",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            "Failed to fetch saved competitions"
        );
      }

      const savedIds =
        (data.savedCompetitions || [])
          .map(
            (item) =>
              item.competition?.id
          )
          .filter(Boolean);

      setSavedCompetitions(savedIds);
    } catch (error) {
      console.error(
        "Saved competitions fetch error:",
        error
      );
    }
  };

  fetchSavedCompetitions();
}, []);

  // ========================================================
  // FILTER COMPETITIONS
  // ========================================================

  const filteredCompetitions =
    useMemo(() => {

      const searchText =
        search.toLowerCase().trim();

      return competitionsData.filter(
        (competition) => {

          const searchMatch =
            !searchText ||
            competition.title
              .toLowerCase()
              .includes(searchText) ||

            competition.category
              .toLowerCase()
              .includes(searchText) ||

            competition.organizer
              .toLowerCase()
              .includes(searchText) ||

            competition.location
              .toLowerCase()
              .includes(searchText) ||

            competition.skills.some(
              (skill) =>
                skill
                  .toLowerCase()
                  .includes(searchText)
            );

          const categoryMatch =
  selectedCategory === "All" ||
  competition.category === selectedCategory;

          const modeMatch =
            mode === "All" ||
            competition.mode === mode;

          const locationMatch =
            location === "All" ||
            competition.location
              .toLowerCase()
              .includes(
                location.toLowerCase()
              );

          return (
            searchMatch &&
            categoryMatch &&
            modeMatch &&
            locationMatch
          );
        }
      );

  }, [
  competitionsData,
  search,
  selectedCategory,
  mode,
  location,
]);

    // ========================================================
// SAVED COMPETITIONS
// ========================================================

const savedCompetitionList =
  competitionsData.filter((competition) =>
    savedCompetitions.includes(
      competition.id
    )
  );

  

  // ========================================================
  // SAVE COMPETITION
  // ========================================================

  const handleSave = async (id) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login to save competitions.");
      return;
    }

    const competition = competitionsData.find(
      (item) => item.id === id
    );

    if (!competition?._id) {
      console.error(
        "Competition MongoDB ID not found:",
        competition
      );

      alert("Competition data is invalid.");
      return;
    }

    const isSaved =
      savedCompetitions.includes(id);

    const response = await fetch(
      `http://localhost:5000/api/saved-competitions/${competition._id}`,
      {
        method: isSaved ? "DELETE" : "POST",

        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(
        data.message ||
          "Failed to update saved competition"
      );
    }

    setSavedCompetitions((previous) => {
      if (isSaved) {
        return previous.filter(
          (item) => item !== id
        );
      }

      return [...previous, id];
    });
  } catch (error) {
    console.error(
      "Save competition error:",
      error
    );

    alert(
      error.message ||
        "Unable to update saved competition."
    );
  }
};
  // ========================================================
  // CLEAR FILTERS
  // ========================================================

  const clearFilters = () => {

  setSearch("");

  setSelectedCategory("All");

  setMode("All");

  setLocation("All");
};



 const competitionCategories = [
  "Hackathon",
  "Ideathon",
  "Coding",
  "DSA",
  "AI / ML",
  "Data Science",
  "Web Development",
  "App Development",
  "Cybersecurity / CTF",
  "Cloud / DevOps",
  "Open Source",
  "Innovation",
  "Startup",
  "Case Study",
  "UI/UX",
  "Project Competition",
];

const groupedCompetitions =
  competitionCategories
    .map((category) => ({
      category,
      competitions:
        filteredCompetitions.filter(
          (competition) =>
            competition.category === category
        ),
    }))
    .filter(
      (group) =>
        group.competitions.length > 0
    );


  // ========================================================
  // UI
  // ========================================================

if (loading) {
  return (
    <div className="competitions-page">
      <div className="results-header">
        <span>Loading competitions...</span>
      </div>
    </div>
  );
}

return (
  <div className="competitions-page">

      {/* HEADER */}

      <div className="competitions-header">
  
  <div className="competitions-small-title">
     CAREER GROWTH
  </div>


  <h1> Competitions</h1>

  <p>
     Discover competitions, build practical skills,
    gain experience and strengthen your career profile.
  </p>
</div>

      {/* SEARCH */}

      <div className="competitions-search-box">

        <span>🔍</span>

        <input
          type="text"
          placeholder="Search competitions, skills, categories..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

     
     {showSaved ? (

  <div className="saved-competitions-page">
    <CompetitionFilters
  selectedCategory={selectedCategory}
  setSelectedCategory={setSelectedCategory}
  mode={mode}
  setMode={setMode}
  location={location}
  setLocation={setLocation}
  clearFilters={clearFilters}
/><br></br>

    <div className="saved-competitions-top">
      <button
        className="back-to-competitions-button"
        onClick={() => setShowSaved(false)}
      >
        ← Back to All Competitions
      </button>
    </div>

    <div className="saved-results-header">
      <span>
        🏆 Showing {savedCompetitionList.length} competitions
      </span>
    </div>

    {savedCompetitionList.length > 0 ? (

      <div className="competitions-grid">

        {savedCompetitionList.map((competition) => (
        <CompetitionCard
  key={competition.id}
  competition={competition}
  isSaved={savedCompetitions.includes(
    competition.id
  )}
  onSave={handleSave}
  onDetails={setSelectedCompetition}
  onRegister={setRegistrationCompetition}
/>
        ))}

      </div>

    ) : (

      <div className="no-saved-competitions">

        <div className="no-saved-icon">
          💾
        </div>

        <h3>
          No Saved Competitions
        </h3>

        <p>
          Save competitions you are interested
          in and they will appear here.
        </p>

        <button
          onClick={() => setShowSaved(false)}
        >
          Browse Competitions
        </button>

      </div>

    )}

  </div>

) : (

  <div className="competitions-layout">

    <CompetitionFilters
      selectedCategory={selectedCategory}
      setSelectedCategory={setSelectedCategory}
      mode={mode}
      setMode={setMode}
      location={location}
      setLocation={setLocation}
      clearFilters={clearFilters}
    />

    {!showSaved && (
      <div className="competition-view-actions">

        <button
          className="saved-competitions-button"
          onClick={() => setShowSaved(true)}
        >
          <span className="saved-heart">
            ♥
          </span>

          <span>
            Saved Competitions
          </span>

          <span className="saved-count">
            {savedCompetitions.length}
          </span>

          <span className="saved-arrow">
            →
          </span>
        </button>

      </div>
    )}

    <div className="competitions-results">

      <div className="results-header">
        <span>
          🏆 Showing {filteredCompetitions.length} competitions
        </span>
      </div>

      {filteredCompetitions.length > 0 ? (

        <div className="competition-category-sections">

          {groupedCompetitions.map((group) => (

            <section
              key={group.category}
              className="competition-category-section"
            >

              <div className="competition-category-header">

                <h2>
                  {group.category}
                </h2>

                <span>
                  {group.competitions.length} competitions
                </span>

              </div>

              <div className="competitions-grid">
{group.competitions.map((competition) => (
  <CompetitionCard
    key={competition.id}
    competition={competition}
    isSaved={savedCompetitions.includes(
      competition.id
    )}
    onSave={handleSave}
    onDetails={setSelectedCompetition}
    onRegister={setRegistrationCompetition}
  />
))}

              </div>

            </section>

          ))}

        </div>

      ) : (

        <div className="no-competitions">

          <div>🔎</div>

          <h3>
            No competitions found
          </h3>

          <p>
            Try changing your search
            or filters.
          </p>

          <button onClick={clearFilters}>
            Clear Filters
          </button>

        </div>

      )}

    </div>

  </div>

)}





      {/* DETAILS */}

      <CompetitionDetails
        competition={
          selectedCompetition
        }
        onClose={() =>
          setSelectedCompetition(null)
        }
      />
      <CompetitionRegistration
  competition={registrationCompetition}
  onClose={() =>
    setRegistrationCompetition(null)
  }
/>

    </div>
  );
};

export default Competitions;