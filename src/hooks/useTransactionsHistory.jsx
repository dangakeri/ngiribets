import { transactionHistory } from "../services/PaymentService";
import { useMutation, useQuery } from "@tanstack/react-query";

export function useTransactionsHistory() {
  const {
    data: transactions,
    isLoading,
    error,
  } = useQuery({
    queryFn: transactionHistory,
    queryKey: ["transactions"],
    onError: (err) => {
      toast.error(err?.message ?? "Something went wrong fetching your history");
    },
  });

  return { transactions, isLoading, error };
}
