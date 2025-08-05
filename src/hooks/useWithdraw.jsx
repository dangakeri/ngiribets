import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { withdrawCash } from "../services/PaymentService";

export function useWithdraw() {
  const {
    mutate: withdrawingCash,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: withdrawCash,
    onSuccess: (res) => {
      if (res.status !== "success") {
        toast.error(
          res.data?.message ?? "Something went wrong try again later"
        );
      } else {
        toast.success(`Withdrawal was successful`);
      }
    },
    error: (err) => {
      toast.error(err);
    },
  });
  return { withdrawingCash, isLoading, error };
}
