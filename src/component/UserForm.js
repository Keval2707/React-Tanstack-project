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
              id="id"
              required
              name="id"
              type="text"
              value={user.id}
              onChange={handleChange}
              readOnly={isNewStudent}
              onMouseDown={() => setValidate(true)}
            />

            {user.id.length === 0 && validate && (
              <span className="errorMsg">Please Enter your ID</span>
            )}
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="name">Name:</label>

          <input
            required
            id="name"
            type="text"
            name="name"
            value={user.name}
            autoComplete="name"
            onChange={handleChange}
            onMouseDown={() => setValidate(true)}
          />

          {user.name.length === 0 && validate && (
            <span className="errorMsg">Please Enter your name</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="place">Place:</label>

          <input
            required
            id="place"
            type="text"
            name="place"
            value={user.place}
            onChange={handleChange}
            onMouseDown={() => setValidate(true)}
          />

          {user.place.length === 0 && validate && (
            <span className="errorMsg">Please Enter your place</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone:</label>

          <input
            required
            id="phone"
            type="text"
            name="phone"
            value={user.phone}
            autoComplete="phone"
            onChange={handleChange}
            onMouseDown={() => setValidate(true)}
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
