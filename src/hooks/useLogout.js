import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { logOut } from "../services/AuthService";
import { useAppState } from "../context/AuthContext";

export function useLogout() {
  const navigate = useNavigate();
  const { dispatch } = useAppState();

  const { mutate: logoutFn, isPending: isLoading } = useMutation({
    mutationFn: logOut,
    onSuccess: () => {
      toast.success("Logged out successfully");
      dispatch({ type: "createAccount", payload: null });
      dispatch({ type: "updateAuthState", payload: false });
      localStorage.clear();
      navigate("/login");
    },
    onError: (err) => {
      toast.error(err.message);
    },
  });

  return { logoutFn, isLoading };
}
