import { useState } from "react";
import { UserForm } from "./component/UserForm";
import { useCreateUser } from "./hooks/useCreateUser";
import { isStudentFormValid } from "./utils/validation";

export const CreateStudent = () => {
  const { mutate } = useCreateUser();

  const [user, setUser] = useState({
    id: "",
    name: "",
    place: "",
    phone: "",
  });

  const [validate, setValidate] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidate(true);
    setError("");

    if (!isStudentFormValid(user, true)) {
      setError("Please fill in all required fields");
      return;
    }

    const userData = {
      name: user.name.trim(),
      place: user.place.trim(),
      phone: user.phone.trim(),
    };

    mutate(userData);
  };

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="container">
      <h2>Add New Student</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <UserForm
        user={user}
        validate={validate}
        setValidate={setValidate}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        isNewStudent={true}
      />
    </div>
  );
};
 
// {/* <button className="btn btn-info" onClick={resetForm}>
//   Reset
// </button> */}

// const resetForm = () => {
//   setUser({
//     id: "",
//     name: "",
//     place: "",
//     phone: "",
//   });
//   setValidate(false);
//   setError("");
// };
