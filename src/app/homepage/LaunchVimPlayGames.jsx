import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../../components/Loader";
import DepositHeader from "../../components/games/DepositHeader";
import { useVimPlayGames } from "../../hooks/useGames";
import { useLaunchVimplayGames } from "../../hooks/useLaunchImoonGame";
function LaunchVimPlayGames() {
  const [launchURL, setLaunchURL] = useState("");
  const { gameID } = useParams();

  const user = JSON.parse(localStorage.getItem("user"));
  const userID = user?.userID;

  if (!gameID || !userID) return;
  const { LaunchVimPlay, isLoading } = useLaunchVimplayGames();
  console.log(userID);
  useEffect(function () {
    let hasLaunched = false;
    const data = {
      gameID,
      userID,
    };

    if (!hasLaunched) {
      LaunchVimPlay(data, {
        onSuccess: (data) => {
          setLaunchURL(data?.data?.gameUrl);
        },
      });
    }
    hasLaunched = true;
  }, []);

  if (isLoading) {
    return <Loader />;
  }
  return (
    <div className="bg-bgBody">
      <DepositHeader />
      <iframe
        style={{ height: "100vh", width: "100vw" }}
        src={launchURL}
        title="Game"
      ></iframe>
    </div>
  );
}

export default LaunchVimPlayGames;
