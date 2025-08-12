import { useFilter } from "./hooks/useFilter";
import { FilterPanel } from "./component/FilterPanel";
import { useDeleteUser } from "./hooks/useDeleteUser";
import { FaChevronLeft } from "react-icons/fa6";
import { IoSearchSharp } from "react-icons/io5";
import { useGetUserList } from "./hooks/useGetUserList";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa6";

export const StudentTable = () => {
  const navigate = useNavigate();

  const { mutate } = useDeleteUser();
  const { data, isLoading } = useGetUserList();

  const {
    filters,
    updateFilter,
    clearFilters,
    filteredData,
    uniquePlaces,
    filterSummary,
    hasActiveFilters,
  } = useFilter(data);

  const [sortedData, setSortedData] = useState([]);
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "default",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const handleView = (id) => {
    navigate(`/student/view/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/student/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      mutate(id);
    }
  };

  // Apply search filtering
  useEffect(() => {
    let results = filteredData || [];

    if (searchTerm !== "") {
      results = results.filter((entry) =>
        Object.values(entry).some(
          (val) =>
            typeof val === "string" &&
            val.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    setSortedData(results);
    setSortConfig({ key: null, direction: "default" });
  }, [searchTerm, filteredData]);

  const handleSort = (key) => {
    let direction = "asc";

    if (sortConfig.key === key) {
      if (sortConfig.direction === "default") {
        direction = "asc";
      } else if (sortConfig.direction === "asc") {
        direction = "desc";
      } else {
        direction = "default";
      }
    } else {
      direction = "asc";
    }

    let sorted;
    if (direction === "default") {
      sorted = [...filteredData];
    } else {
      sorted = [...sortedData].sort((a, b) => {
        if (direction === "asc") {
          return a[key].toString().localeCompare(b[key].toString());
        } else {
          return b[key].toString().localeCompare(a[key].toString());
        }
      });
    }

    setSortedData(sorted);
    setSortConfig({ key, direction });
  };

  const iconRenderer = {
    asc: <FaArrowUp />,
    desc: <FaArrowDown />,
    default: <></>,
  };

  const getSortIndicator = (columnKey) => {
    if (sortConfig.key === columnKey) {
      return iconRenderer[sortConfig.direction];
    }
  };

  const clearAllSearchAndFilters = () => {
    setSearchTerm("");
    clearFilters();
  };

  if (isLoading) {
    return (
      <div className="container">
        <p>Loading Students...</p>
      </div>
    );
  }

  return (
    <>
      <div className="container">
        <h2>Student Records</h2>

        <FilterPanel
          filters={filters}
          updateFilter={updateFilter}
          clearFilters={clearFilters}
          uniquePlaces={uniquePlaces}
          filterSummary={filterSummary}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Button to toggle search input */}
        <div className="button-container" style={{ marginBottom: "10px" }}>
          <Link to="/student/create" className="btn btn-add">
            Add new Students
          </Link>

          <button
            className="btn btn-search"
            onClick={() => setShowSearch((prev) => !prev)}
            title="Search"
          >
            {showSearch ? <FaChevronLeft /> : <IoSearchSharp />}
          </button>
        </div>

        {/* Search bar (only visible when showSearch is true) */}
        {showSearch && (
          <div className="search-container" style={{ marginBottom: "20px" }}>
            <input
              id="search"
              type="text"
              name="search"
              value={searchTerm}
              className="search-input"
              placeholder="Search across all fields..."
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {(searchTerm || hasActiveFilters) && (
              <button
                className="btn btn-clear-all"
                onClick={clearAllSearchAndFilters}
                style={{ marginLeft: "10px" }}
              >
                Clear All
              </button>
            )}
          </div>
        )}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Sl No.</th>

                <th
                  onClick={() => handleSort("name")}
                  style={{ cursor: "pointer" }}
                >
                  Name {getSortIndicator("name")}
                </th>

                <th
                  onClick={() => handleSort("place")}
                  style={{ cursor: "pointer" }}
                >
                  Place{getSortIndicator("place")}
                </th>

                <th
                  onClick={() => handleSort("phone")}
                  style={{ cursor: "pointer" }}
                >
                  Phone{getSortIndicator("phone")}
                </th>

                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sortedData && sortedData.length > 0 ? (
                sortedData.map((item, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.place}</td>
                    <td>{item.phone}</td>
                    <td>
                      <button
                        className="btn btn-info"
                        onClick={() => handleView(item.id)}
                      >
                        View
                      </button>

                      <button
                        className="btn btn-primary"
                        onClick={() => handleEdit(item.id)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5">
                    {hasActiveFilters || searchTerm
                      ? "No records match your search criteria"
                      : "No Records Found"}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};
