import { useMutation, useQueryClient } from "@tanstack/react-query";
import { register } from "../services/AuthService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

export function useRegister() {
  const queryClient = useQueryClient();

  const { mutate: registerFn, isPending: isLoading } = useMutation({
    mutationFn: ({ phone, password }) => register({ phone, password }),
    onSuccess: (user) => {
      if (user?.user) {
        localStorage.setItem("user", JSON.stringify(user?.user));
        queryClient.setQueryData(["user"], user?.user);
        toast.success("Registered Successfull");
      } else {
        toast.error(user?.error);
      }
    },
    onError: (err) => {
      toast.error("Provided phone or password are incorrect");
    },
  });

  return { registerFn, isLoading };
}
