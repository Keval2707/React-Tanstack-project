import { Link } from "react-router-dom";

export const UserForm = ({
  user,
  validate,
  setValidate,
  handleSubmit,
  handleChange,
  isNewStudent = false,
}) => {
  return (
    <>
      <form onSubmit={handleSubmit}>
        {!isNewStudent && (
          <div className="form-group">
            <label htmlFor="id">ID:</label>
            <input
              type="text"
              id="id"
              name="id"
              required
              value={user.id}
              onMouseDown={() => setValidate(true)}
              onChange={handleChange}
              readOnly={isNewStudent}
            />

            {user.id.length === 0 && validate && (
              <span className="errorMsg">Please Enter your ID</span>
            )}
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="name">Name:</label>

          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            required
            value={user.name}
            onMouseDown={() => setValidate(true)}
            onChange={handleChange}
          />

          {user.name.length === 0 && validate && (
            <span className="errorMsg">Please Enter your name</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="place">Place:</label>

          <input
            type="text"
            id="place"
            name="place"
            required
            value={user.place}
            onMouseDown={() => setValidate(true)}
            onChange={handleChange}
          />

          {user.place.length === 0 && validate && (
            <span className="errorMsg">Please Enter your place</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone:</label>

          <input
            type="text"
            id="phone"
            name="phone"
            autoComplete="phone"
            required
            value={user.phone}
            onMouseDown={() => setValidate(true)}
            onChange={handleChange}
          />

          {user.phone.length === 0 && validate && (
            <span className="errorMsg">Please Enter your Phone Number</span>
          )}
        </div>

        <button className="btn btn-save">Save</button>

        <Link to="/" className="btn btn-back">
          Back
        </Link>
      </form>
    </>
  );
};
