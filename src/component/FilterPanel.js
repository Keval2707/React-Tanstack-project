import { useState } from "react";
import { FaFilter, FaTimes, FaChevronDown, FaChevronUp } from "react-icons/fa";

export const FilterPanel = ({
  filters,
  updateFilter,
  clearFilters,
  uniquePlaces,
  filterSummary,
  hasActiveFilters,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showPlaceDropdown, setShowPlaceDropdown] = useState(false);

  const handlePlaceSelect = (place) => {
    setShowPlaceDropdown(false);
    updateFilter("place", place);
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <button className="filter-toggle-btn" onClick={toggleExpanded}>
          <FaFilter />

          <span>Filters</span>
          
          {isExpanded ? <FaChevronUp /> : <FaChevronDown />}

          {hasActiveFilters && <span className="filter-count-badge">●</span>}
        </button>

        <div className="filter-summary">
          {hasActiveFilters ? (
            <span>
              Showing {filterSummary.filtered} of {filterSummary.total} records
            </span>
          ) : (
            <span>{filterSummary.total} records</span>
          )}
        </div>

        {hasActiveFilters && (
          <button className="btn btn-clear-filters" onClick={clearFilters}>
            <FaTimes />
            Clear All
          </button>
        )}
      </div>

      {isExpanded && (
        <div className="filter-controls">
          <div className="filter-row">
            <div className="filter-group">
              <label htmlFor="filter-name">Name:</label>

              <input
                type="text"
                id="filter-name"
                value={filters.name}
                className="filter-input"
                placeholder="Search by name..."
                onChange={(e) => updateFilter("name", e.target.value)}
              />

              {filters.name && (
                <button
                  className="clear-single-filter"
                  onClick={() => updateFilter("name", "")}
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <div className="filter-group">
              <label htmlFor="filter-place">Place:</label>

              <div className="filter-dropdown-container">
                <input
                  type="text"
                  id="filter-place"
                  value={filters.place}
                  className="filter-input"
                  placeholder="Search by place..."
                  onFocus={() => setShowPlaceDropdown(true)}
                  onChange={(e) => updateFilter("place", e.target.value)}
                />

                <button
                  className="dropdown-toggle"
                  onClick={() => setShowPlaceDropdown(!showPlaceDropdown)}
                >
                  {showPlaceDropdown ? <FaChevronUp /> : <FaChevronDown />}
                </button>

                {showPlaceDropdown && uniquePlaces.length > 0 && (
                  <div className="filter-dropdown">
                    <button
                      className="dropdown-item"
                      onClick={() => handlePlaceSelect("")}
                    >
                      All Places
                    </button>

                    {uniquePlaces.map((place, index) => (
                      <button
                        key={index}
                        className="dropdown-item"
                        onClick={() => handlePlaceSelect(place)}
                      >
                        {place}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {filters.place && (
                <button
                  className="clear-single-filter"
                  onClick={() => updateFilter("place", "")}
                >
                  <FaTimes />
                </button>
              )}
            </div>

            <div className="filter-group">
              <label htmlFor="filter-phone">Phone:</label>

              <input
                type="text"
                id="filter-phone"
                value={filters.phone}
                className="filter-input"
                placeholder="Search by phone..."
                onChange={(e) => updateFilter("phone", e.target.value)}
              />

              {filters.phone && (
                <button
                  className="clear-single-filter"
                  onClick={() => updateFilter("phone", "")}
                >
                  <FaTimes />
                </button>
              )}
            </div>
          </div>

          {hasActiveFilters && (
            <div className="active-filters">
              <span className="active-filters-label">Active filters:</span>

              <div className="active-filters-list">
                {filters.name && (
                  <span className="filter-tag">
                    Name: {filters.name}
                    <button onClick={() => updateFilter("name", "")}>
                      <FaTimes />
                    </button>
                  </span>
                )}

                {filters.place && (
                  <span className="filter-tag">
                    Place: {filters.place}
                    <button onClick={() => updateFilter("place", "")}>
                      <FaTimes />
                    </button>
                  </span>
                )}

                {filters.phone && (
                  <span className="filter-tag">
                    Phone: {filters.phone}
                    <button onClick={() => updateFilter("phone", "")}>
                      <FaTimes />
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
