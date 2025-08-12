export const userKeys = {
  all: ["user"],

  userList: () => [...userKeys.all, "list"],
  
  createUser: () => [...userKeys.all, "add"],
  
  options: () => [...userKeys.all, "options"],
  
  getUser: (userId) => [...userKeys.all, "get", userId],
  
  editUser: (userId) => [...userKeys.all, "edit", userId],
  
  deleteUser: (userId) => [...userKeys.all, "delete", userId],
};
