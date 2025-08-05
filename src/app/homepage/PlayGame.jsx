import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import DepositModal from "../../components/payment/DepositModal";
import Loader from "../../components/Loader";
import { useGameSession } from "../../hooks/useGameSession";
import DepositHeader from "../../components/games/DepositHeader";

function PlayGame() {
  const { gameAlias } = useParams();

  const { launchGame, isLoading, error } = useGameSession();

  const [launchURL, setLaunchURL] = useState("");

  useEffect(() => {
    let hasLaunched = false;

    if (!hasLaunched) {
      const user = JSON.parse(localStorage.getItem("user"));
      const userID = user?.userID;
      console.log("This is the userID", userID);

      const data = { userId: userID, game: gameAlias };
      launchGame(data, {
        onSuccess: (data) => {
          setLaunchURL(data?.launchUrl);
        },
        onError: () => {},
      });

      hasLaunched = true;
    }
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader />;
      </div>
    );
  }

  if (error) {
    return <div>Error launching error</div>;
  }

  const launchUrl = launchURL;
  console.log("This is the launch URL", launchUrl);

  return (
    <>
      <DepositHeader />
      <iframe
        src={`${launchUrl}`}
        className="w-full h-[calc(100vh-2.5rem)] border-none"
        title="Game"
      ></iframe>
    </>
  );
}

export default PlayGame;
