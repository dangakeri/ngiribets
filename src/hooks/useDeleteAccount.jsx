import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";

import { deleteAccount } from "../services/AuthService";
import { useNavigate } from "react-router";

export function useDeleteAccount() {
  const navigate = useNavigate();
  const { mutate: deleteAccountFn, isPending: isLoading } = useMutation({
    mutationFn: deleteAccount,
    onSuccess: () => {
      toast.success("Account Deleted successfully");
      navigate(`/`);
      localStorage.clear();
    },
    onError: (err) => {
      toast.error("Your acccount could not be deleted");
    },
  });
  return { deleteAccountFn, isLoading };
}
