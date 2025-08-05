import toast from "react-hot-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import { updateBalance } from "../services/PaymentService";

export function useUpdateBalance() {
  const {
    data: balance,
    isLoading,
    error,
  } = useQuery({
    queryFn: updateBalance,
    queryKey: ["balance"],
    onSuccess: (res) => {},
    onError: (err) => {
      toast.error(err);
    },
  });
  return { balance, isLoading, error };
}
