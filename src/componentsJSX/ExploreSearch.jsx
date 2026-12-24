import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { HiMiniArrowSmallRight } from "react-icons/hi2";
import "../componentsCSS/ExploreSearch.css";

const ExploreSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    console.log("Searching for:", searchQuery.trim());
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }

    setSearchQuery("")
  };

  return (
    <div className="explore-search-container">
      <div className="search-icon">
        <CiSearch />
      </div>

      <input
        type="text"
        id="searchInput"
        placeholder="Search destinations by name, country or region..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button
        className="search-button"
        onClick={handleSearch}
        aria-label="Search destinations"
      >
        <HiMiniArrowSmallRight />
      </button>
    </div>
  );
};

export default ExploreSearch;
