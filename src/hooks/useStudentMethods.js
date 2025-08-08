export const userKeys = {
  all: ["user"],

  editUser: (userId) => [...userKeys.all, "edit", userId],

  getUser: (userId) => [...userKeys.all, "get", userId],

  deleteUser: (userId) => [...userKeys.all, "delete", userId],

  userList: () => [...userKeys.all, "list"],

  createUser: () => [...userKeys.all, "add"],

  options: () => [...userKeys.all, "options"],
};
