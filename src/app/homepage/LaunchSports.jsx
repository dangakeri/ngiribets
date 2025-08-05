import { useState, useEffect } from "react";
import { useSportGames } from "../../hooks/useGames";
import Loader from "../../components/Loader";
import DepositHeader from "../../components/games/DepositHeader";
import { useAppState } from "../../context/AuthContext";

function LaunchSports() {
  const [launchURL, setLaunchURL] = useState("");
  const { launchSport, isLoading, error } = useSportGames();
  const { user } = useAppState();
  const funModeLaunchUrl =
    "https://spsw.gsportsbook.com?serverUrl=https%3A%2F%2Fapispsw.gsportsbook.com";

  useEffect(function () {
    let hasLaunched = false;
    const _ = "";
    if (!hasLaunched) {
      launchSport(_, {
        onSuccess: (data) => {
          setLaunchURL(data?.url);
        },
      });
    }

    hasLaunched = true;
  }, []);
  if (isLoading) {
    return <Loader />;
  }
  return (
    <>
      <iframe
        className="w-full h-[calc(60dvh)] lg:h-[calc(48vh)] border-none"
        src={!user ? funModeLaunchUrl : funModeLaunchUrl}
      ></iframe>
    </>
  );
}

export default LaunchSports;
