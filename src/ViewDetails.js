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
