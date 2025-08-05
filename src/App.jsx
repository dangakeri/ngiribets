import "./App.css";
import Homepage from "./app/homepage/Homepage";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import PromotionsPage from "./app/promotions/promotionsPage";
import FreeBetsPage from "./app/Freebet/FreeBetsPage";
import ProfilePage from "./app/profile/ProfilePage";
import TermsOfService from "./app/Auth/TermsOfService";
import ForgotPasswordPage from "./app/Auth/ForgotPasswordPage";
import { AppProvider } from "./context/AuthContext";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import LoginPage from "./app/Auth/LoginPage";
import RegisterPage from "./app/Auth/RegisterPage";
import PlayGame from "./app/homepage/PlayGame";
import ViewAllGames from "./app/homepage/ViewAllGames";
import ScrollAllGames from "./app/homepage/scrollAllGames";
import AllGames from "./app/homepage/AllGames";
import HistoryPage from "./app/profile/HistoryPage";
import ResetPassword from "./app/Auth/resetPassword";
import PaymentView from "./app/payment/PaymentView";
import { ChakraProvider } from "@chakra-ui/react";
import { jwtDecode } from "jwt-decode";

import ImoonPlayGame from "./app/homepage/imoon/ImoonPlayGame";
import LaunchSports from "./app/homepage/LaunchSports";
import { useEffect, useState } from "react";
import { ModalProvider } from "./context/ModalContext";
import SplashLoader from "./components/SplashLoader";
import { TabProvider } from "./context/TabContext";
import LaunchVimPlayGames from "./app/homepage/LaunchVimPlayGames";
import PrivacyPolicy from "./app/Auth/PrivacyPolicy";
import AMlPolicy from "./app/Auth/AMLPolicy";
import TermsAndConditions from "./app/Auth/TermsOfService";
import ResponsibleGambling from "./app/Auth/ResponsibleGaming";
// import { useTawk } from "./hooks/useTawk";

function useAutoLogout(token, logoutFunction) {
  useEffect(() => {
    if (!token || typeof token !== "string" || token.split(".").length !== 3) {
      // Skip if token is not a valid JWT format
      return;
    }

    const decoded = jwtDecode(token);
    const exp = decoded.exp * 1000;
    const timeout = exp - Date.now();

    if (timeout <= 0) {
      logoutFunction();
    } else {
      const timerId = setTimeout(() => {
        logoutFunction();
      }, timeout);

      return () => clearTimeout(timerId);
    }
  }, [token, logoutFunction]);
}

function App() {
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);
  const queryCleint = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 100,
      },
    },
  });

  const token = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  useAutoLogout(token, logout);

  return (
    <>
      {isLoading ? (
        <SplashLoader />
      ) : (
        <QueryClientProvider client={queryCleint}>
          <ChakraProvider>
            <AppProvider>
              <ModalProvider>
                <TabProvider>
                  <BrowserRouter>
                    <Routes>
                      <Route
                        path="playGame/:gameProvider/:gameAlias"
                        element={<PlayGame />}
                      ></Route>{" "}
                      <Route
                        path="imoonPlayGame/:gameID"
                        element={<ImoonPlayGame />}
                      />{" "}
                      <Route
                        path="vimPlaygame/:gameID"
                        element={<LaunchVimPlayGames />}
                      />
                      <Route path="sports" element={<LaunchSports />} />
                      <Route path="/callback/:id" element={<PaymentView />} />
                      <Route element={<AppLayout />}>
                        <Route index element={<Navigate to="home" />} />
                        <Route path="home" element={<Homepage />} />
                        <Route path="promotion" element={<PromotionsPage />} />
                        <Route path="freebets" element={<FreeBetsPage />} />
                        <Route path="profile" element={<ProfilePage />} />
                        <Route
                          path="termsofservice"
                          element={<TermsOfService />}
                        />
                        <Route path="history" element={<HistoryPage />} />
                        <Route
                          path="viewAll/:provider"
                          element={<ViewAllGames />}
                        />
                        <Route
                          path="scrollAll/:provider"
                          element={<ScrollAllGames />}
                        />{" "}
                        <Route
                          path="allGames/:provider"
                          element={<AllGames />}
                        />
                        <Route path="*" element={<Homepage />} />
                        {/* AUTH ROUTES */}
                        <Route
                          path="forgotpassword"
                          element={<ForgotPasswordPage />}
                        />
                        <Route path="login" element={<LoginPage />} />
                        <Route path="register" element={<RegisterPage />} />
                        <Route path="reset" element={<ResetPassword />} />
                        <Route
                          path="privacyPolicy"
                          element={<PrivacyPolicy />}
                        />
                        <Route path="amlPolicy" element={<AMlPolicy />} />
                        <Route
                          path="responsible-gaming"
                          element={<ResponsibleGambling />}
                        />
                        <Route
                          path="termsAndCondition"
                          element={<TermsAndConditions />}
                        />
                      </Route>
                    </Routes>
                  </BrowserRouter>
                </TabProvider>
              </ModalProvider>
            </AppProvider>
            <Toaster
              position="top-center"
              gutter={12}
              containerStyle={{ margin: "8px" }}
              toastOptions={{
                success: {
                  duration: 3000,
                },
                error: {
                  duration: 3000,
                },
                style: {
                  fontSize: "16px",
                  maxWidth: "500px",
                  padding: "16px 24px",
                  backgroundColor: "#9333ea",
                  color: "#fff",
                  zIndex: 9999999,
                },
              }}
            />{" "}
          </ChakraProvider>
        </QueryClientProvider>
      )}
    </>
  );
}

export default App;
