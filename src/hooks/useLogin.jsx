import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { logIn } from "../services/AuthService";

export function useLogIn() {
  const queryClient = useQueryClient();

  const { mutate: logInFn, isPending: isLoading } = useMutation({
    mutationFn: ({ phone, password }) => logIn({ phone, password }),
    onSuccess: (user) => {
      if (user?.user) {
        localStorage.setItem("user", JSON.stringify(user?.user));
        queryClient.setQueryData(["user"], user?.user);
        toast.success("Log in Successfull");
      } else {
        localStorage.clear();

        toast.error(user?.error ?? "Log in failed");
      }
    },
    onError: (err) => {
      toast.error("Provided phone or password are incorrect");
      // toast.error(err);
    },
  });

  return { logInFn, isLoading };
}
