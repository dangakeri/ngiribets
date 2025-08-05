import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { depositCash } from "../services/PaymentService";
import { useNavigate } from "react-router-dom";

export function usePayment() {
  const navigate = useNavigate();
  const {
    mutate: makingPayment,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: depositCash,
    onSuccess: (res) => {
      toast.success(
        "Check your phone. When prompted, enter your M-Pesa pin on your phone to complete payment"
      );
      navigate(`/callback/${res?.data?.txnID}`);
    },
    onError: (err) => {
      toast.error(err?.message ?? "Something went wrong");
    },
  });

  return { makingPayment, isLoading, error };
}
