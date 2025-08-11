import { userKeys } from "./useStudentMethods";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

export const useDeleteUser = (studentid) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: userKeys.deleteUser(studentid),

      mutationFn: async (id) => {
      const response = await axios.delete(
        `http://localhost:8000/student/${id}`
      );

      return response.data;
    },
 
    onSuccess: () => {
      alert("Data Deleted Successfully!");
      queryClient.invalidateQueries(userKeys.userList());
    },

    onError: () => {
      alert("Error Deleting Data!");
    },
  });
};
