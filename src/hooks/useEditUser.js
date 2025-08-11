import axios from "axios";
import { userKeys } from "./useStudentMethods";
import { useNavigate } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";

export const useEditUser = (studentid) => {
  const navigate = useNavigate();

  const { data: studentData, isLoading } = useQuery({
    queryKey: userKeys.getUser(studentid),

    queryFn: async () => {
      const response = await axios.get(
        `http://localhost:8000/student/${studentid}`
      );

      return response.data;
    },
  });

  const editMutation = useMutation({
    mutationKey: userKeys.editUser(studentid),

    mutationFn: async (userData) => {
      const response = await axios.put(
        `http://localhost:8000/student/${studentid}`,
        userData
      );

      return response.data;
    },
 
    onSuccess: () => {
      alert("Data Updated Successfully!");
      navigate("/");
    },

    onError: (error) => {
      console.error("Error:", error);
      alert("Failed to update student data");
    },
  });

  return {
    isLoading,
    studentData,
    editMutation,
  };
};
