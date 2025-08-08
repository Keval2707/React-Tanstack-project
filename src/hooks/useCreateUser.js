import axios from "axios";
import { userKeys } from "./useStudentMethods";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";

export const useCreateUser = () => {
  const navigate = useNavigate();

  return useMutation({
    mutationKey: userKeys.createUser(),

    mutationFn: async (userData) => {
      console.log("🚀 Starting mutation with key:", userKeys.createUser());
      console.log("📝 User data:", userData);

      const response = await axios.post(
        "http://localhost:8000/student",
        userData
      );
 
      if (response.status < 200 || response.status >= 300) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.data;
    },

    onSuccess: () => {
      alert("Data Saved Successfully!");
      navigate("/");
    },

    onError: (error) => {
      console.error("Error:", error);
      alert("Failed to save student data");
    },
  });
};
