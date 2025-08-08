import { UserForm } from "./component/UserForm";
import { useParams } from "react-router";
import { useEditUser } from "./hooks/useEditUser";
import { isStudentFormValid } from "./utils/validation";
import { useEffect, useState } from "react";

export const EditStudent = () => {
  const { studentid } = useParams();
  const [validate, setValidate] = useState(false);
  const [user, setUser] = useState({
    id: "",
    name: "",
    place: "",
    phone: "",
  });

  const { isLoading, editMutation, studentData } = useEditUser(studentid);

  useEffect(() => {
    if (studentData) {
      setUser(studentData);
    }
  }, [studentData]);

  if (isLoading) {
    return (
      <div className="container">
        <p>Loading student data...</p>
      </div>
    );
  }
 
  const handleSubmit = (e) => {
    e.preventDefault();
    setValidate(true);

    if (!isStudentFormValid(user)) {
      alert("Please fill in all required fields");
      return;
    }

    editMutation.mutate(user);
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h2>Edit Student Details</h2>

      <UserForm
        user={user}
        validate={validate}
        setValidate={setValidate}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
      />
    </div>
  );
};
