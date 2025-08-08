import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { userKeys } from "./useStudentMethods";

export const useGetUserList = () => {
  const { userList } = userKeys;

  return useQuery({
    queryKey: userList(),

    queryFn: async () => {
      const response = await axios.get(`http://localhost:8000/student`);

      return response.data;
    },
  });
};

// const deleteMutation = useMutation({
//   mutationFn: async (id) => {
//     const response = axios.delete(`http://localhost:8000/student/${id}`);

//     if (response.status < 200 || response.status >= 300) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     return response.data;
//   },

//   onSuccess: () => {
//     alert("Data Deleted Successfully!");
//     queryClient.invalidateQueries(["student"]);
//   },

//   onError: (error) => {
//     console.error("Error:", error);
//     alert("Failed to delete student data");
//   },
// });
