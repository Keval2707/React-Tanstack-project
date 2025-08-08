import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { userKeys } from "./useStudentMethods";

export const useUserDetails = (studentid) => {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: userKeys.getUser(studentid),

    queryFn: async () => {
      const response = await axios.get(
        `http://localhost:8000/student/${studentid}`
      );

      if (response.status < 200 || response.status >= 300) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.data;
    },
  });

  return { data, isLoading, isError, error };
};
