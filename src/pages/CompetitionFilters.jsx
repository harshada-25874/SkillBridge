import React from "react";
import "./CompetitionFilters.css";

const categories = [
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

const CompetitionFilters = ({
  selectedCategory,
  setSelectedCategory,
  mode,
  setMode,
  location,
  setLocation,
  clearFilters,
}) => {
  return (
    <div className="competition-filters">

      {/* CATEGORY */}

      <div className="competition-filter-group">

        <label>
          🏆 Competition Type
        </label>

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
          </option>

          {categories.map((category) => (
            <option
              key={category}
              value={category}
            >
              {category}
            </option>
          ))}
        </select>

      </div>


      {/* MODE */}

      <div className="competition-filter-group">

        <label>
          💻 Mode
        </label>

        <select
          value={mode}
          onChange={(e) =>
            setMode(e.target.value)
          }
        >
          <option value="All">
            All Modes
          </option>

          <option value="Online">
            Online
          </option>

          <option value="Offline">
            Offline
          </option>

          <option value="Hybrid">
            Hybrid
          </option>
        </select>

      </div>


      {/* LOCATION */}

      <div className="competition-filter-group">

        <label>
          📍 Location
        </label>

       <select
  value={location}
  onChange={(e) =>
    setLocation(e.target.value)
  }
>
  <option value="All">
    All Locations
  </option>

  <option value="Maharashtra">
    Maharashtra
  </option>

  <option value="Delhi">
    Delhi
  </option>

  <option value="Karnataka">
    Karnataka
  </option>

  <option value="Tamil Nadu">
    Tamil Nadu
  </option>

  <option value="Telangana">
    Telangana
  </option>

  <option value="Gujarat">
    Gujarat
  </option>

  <option value="Uttar Pradesh">
    Uttar Pradesh
  </option>

  <option value="West Bengal">
    West Bengal
  </option>

  <option value="Rajasthan">
    Rajasthan
  </option>

  <option value="Kerala">
    Kerala
  </option>

  <option value="Madhya Pradesh">
    Madhya Pradesh
  </option>

  <option value="Haryana">
    Haryana
  </option>

  <option value="Punjab">
    Punjab
  </option>

  <option value="Bihar">
    Bihar
  </option>

  <option value="Odisha">
    Odisha
  </option>

  <option value="Andhra Pradesh">
    Andhra Pradesh
  </option>

  <option value="Goa">
    Goa
  </option>

  <option value="Jharkhand">
    Jharkhand
  </option>

  <option value="Chhattisgarh">
    Chhattisgarh
  </option>

  <option value="Uttarakhand">
    Uttarakhand
  </option>
</select>

      </div>


      {/* CLEAR */}

      <button
        className="competition-clear-button"
        onClick={clearFilters}
      >
        Clear All
      </button>

    </div>
  );
};

export default CompetitionFilters;