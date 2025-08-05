import { Outlet, useNavigate } from "react-router";
import { useAppState } from "../../context/AuthContext";
import { useEffect } from "react";

function AuthLayout() {
  const { user, isAuth, getCurrentUser } = useAppState();

  const navigate = useNavigate();

  // Run on mount to fetch user
  useEffect(() => {
    getCurrentUser();
  }, []);

  // Watch for isAuth changes and navigate accordingly
  useEffect(() => {
    if (isAuth === true) {
      navigate("/home");
    } else if (isAuth === false) {
      navigate("/login");
    }
  }, [isAuth, navigate]);

  return (
    <>
      <Outlet />
    </>
  );
}

export default AuthLayout;
