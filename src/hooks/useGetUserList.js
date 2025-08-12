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
