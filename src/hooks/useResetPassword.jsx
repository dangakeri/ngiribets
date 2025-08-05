import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../services/AuthService";
import toast from "react-hot-toast";

function useResetPassword() {
  const {
    mutate: resetPasswordAPI,
    isPending,
    error,
  } = useMutation({
    mutationFn: resetPassword,
    onSuccess: (data) => {
      toast.success("Password reset was Successfull");
    },
    onError: (error) => {
      toast.error("Something went wrong, Please try again");
    },
  });
  return { resetPasswordAPI, isPending, error };
}

export default useResetPassword;
