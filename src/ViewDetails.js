import { useUserDetails } from "./hooks/useUserDetails";
import { Link, useParams } from "react-router";

export const ViewDetails = () => {
  const { studentid } = useParams();
  const { data, isLoading, isError, error } = useUserDetails(studentid);

  if (isLoading) {
    return (
      <div className="container">
        <p>Loading student data...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="container">
        <p>Error: {error.message}</p>

        <Link to="/" className="btn btn-back">
          Back
        </Link>
      </div>
    );
  }
 
  if (!data) {
    return (
      <div className="container">
        <p>No student data found.</p>

        <Link to="/" className="btn btn-back">
          Back
        </Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>View Student Details</h1>

      {data && (
        <div className="details">
          <p>
            <strong>ID: </strong>
            {data.id}
          </p>

          <p>
            <strong>Name: </strong>
            {data.name}
          </p>

          <p>
            <strong>Place: </strong>
            {data.place}
          </p>

          <p>
            <strong>Phone: </strong>
            {data.phone}
          </p>
        </div>
      )}

      <Link to="/" className="btn btn-back">
        Back
      </Link>
    </div>
  );
};


// import { useFilter } from "./hooks/useFilter";
// import { useNavigate } from "react-router";
// import { FilterPanel } from "./component/FilterPanel";
// import { FaChevronLeft } from "react-icons/fa6";
// import { useDeleteUser } from "./hooks/useDeleteUser";
// import { useGetUserList } from "./hooks/useGetUserList";
// import { useEffect, useState } from "react";

// export const SearchStudent = () => {
//   const navigate = useNavigate();

//   const { mutate } = useDeleteUser();
//   const { data, isLoading } = useGetUserList();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [searchResults, setSearchResults] = useState(data);

//   const {
//     filters,
//     updateFilter,
//     clearFilters,
//     filteredData,
//     uniquePlaces,
//     filterSummary,
//     hasActiveFilters,
//   } = useFilter(data);

//   const [finalResults, setFinalResults] = useState([]);

//   useEffect(() => {
//     let results = filteredData || [];

//     if (searchTerm !== "") {
//       results = results.filter((entry) =>
//         Object.values(entry).some(
//           (val) =>
//             typeof val === "string" &&
//             val.toLowerCase().includes(searchTerm.toLowerCase())
//         )
//       );
//     }

//     setFinalResults(results);
//   }, [searchTerm, filteredData]);

//   useEffect(() => {
//     setSearchResults(data);
//   }, [data]);

//   const handleView = (id) => {
//     navigate(`/student/view/${id}`);
//   };

//   const handleEdit = (id) => {
//     navigate(`/student/edit/${id}`);
//   };

//   const handleDelete = (id) => {
//     if (window.confirm("Are you sure you want to delete?")) {
//       mutate(id);
//     }
//   };

//   const handleBack = () => {
//     navigate("/");
//   };

//   const clearAllSearchAndFilters = () => {
//     setSearchTerm("");
//     clearFilters();
//   };

//   if (isLoading) {
//     return (
//       <div className="container">
//         <p>Loading Students...</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       <div className="container">
//         <h2>Search & Filter Students</h2>

//         <FilterPanel
//           filters={filters}
//           updateFilter={updateFilter}
//           clearFilters={clearFilters}
//           uniquePlaces={uniquePlaces}
//           searchResults={searchResults}
//           filterSummary={filterSummary}
//           hasActiveFilters={hasActiveFilters}
//         />

//         <div className="search-container" style={{ marginBottom: "20px" }}>
//           <input
//             type="text"
//             name="search"
//             id="search"
//             placeholder="Additional search across all fields..."
//             className="search-input"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />

//           <button className="btn btn-search" onClick={handleBack}>
//             <FaChevronLeft />
//           </button>

//           {(searchTerm || hasActiveFilters) && (
//             <button
//               className="btn btn-clear-all"
//               onClick={clearAllSearchAndFilters}
//               style={{ marginLeft: "10px" }}
//             >
//               Clear All
//             </button>
//           )}
//         </div>

//         <div
//           className="results-summary"
//           style={{ marginBottom: "15px", fontSize: "14px", color: "#6c757d" }}
//         >
//           {searchTerm && <span>Search: "{searchTerm}" | </span>}
//           Showing {finalResults.length} of {data?.length || 0} records
//           {(hasActiveFilters || searchTerm) && <span> (filtered)</span>}
//         </div>

//         <div>
//           <table>
//             <thead>
//               <tr>
//                 <th>Sl No.</th>
//                 <th>Name</th>
//                 <th>Place</th>
//                 <th>Phone</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>

//             <tbody>
//               {finalResults && finalResults.length > 0 ? (
//                 finalResults.map((item, index) => (
//                   <tr key={index}>
//                     <td>{index + 1}</td>
//                     <td>{item.name}</td>
//                     <td>{item.place}</td>
//                     <td>{item.phone}</td>
//                     <td>
//                       <button
//                         onClick={() => handleView(item.id)}
//                         className="btn btn-info"
//                       >
//                         View
//                       </button>

//                       <button
//                         onClick={() => handleEdit(item.id)}
//                         className="btn btn-primary"
//                       >
//                         Edit
//                       </button>

//                       <button
//                         onClick={() => handleDelete(item.id)}
//                         className="btn btn-danger"
//                       >
//                         Delete
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5">
//                     {hasActiveFilters || searchTerm
//                       ? "No records match your search criteria"
//                       : "No Records Found"}
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </>
//   );
// };
