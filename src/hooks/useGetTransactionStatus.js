import { useMutation } from "@tanstack/react-query";
import { getTransactionStatus } from "../services/PaymentService";
import { usePayment } from "./usePayment";

export function useGetTransactionStatus() {
  const {
    mutate: getTransactionStatusAPI,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: (uniqueID) => {
      const { makingPayment } = usePayment();
      const { uniqueID } = makingPayment();
      getTransactionStatus(uniqueID);
    },
    onSuccess: () => {},
  });

  return { getTransactionStatusAPI, isLoading, error };
}
