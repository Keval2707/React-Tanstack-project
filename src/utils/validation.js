export const isStudentFormValid = (user, isNewStudent = false) => {
  const { id, name, place, phone } = user;

  // For new students, don't validate ID
  if (isNewStudent) {
    return [name, place, phone].every(
      (field) => typeof field === "string" && field.trim() !== ""
    );
  }

  // For existing students, validate all fields including ID
  return [id, name, place, phone].every(
    (field) => typeof field === "string" && field.trim() !== ""
  );
};
 