import { useEffect, useMemo } from "react";
import BetsCard from "../../components/games/BetsCard";
import CorouselBanner from "../../components/games/corouselBanner";
import Navbar from "../../components/Navbar";
import { useAppState } from "../../context/AuthContext";
import { useGames, useImoonGames, useVimPlayGames } from "../../hooks/useGames";
import GameWinnerMarquee from "../../components/games/GameWinnerMarquee";
import useWindowSize from "../../hooks/useWindowSize";
import { useANewppState } from "../../context/ModalContext";
import PopUp from "../../components/PopUp";
import AviatorBanner from "../../components/homepage/Aviator";
import LaunchSports from "./LaunchSports";
import { useNavigate } from "react-router";
import { IMAGE_URL } from "../../utils/configs";
import ImoonBetsCard from "../../components/games/imoon/ImoonBetsCard";
import VimplayBetsCard from "./VimplayBetsCard";
import { useTabContext } from "../../context/TabContext";
import toast, { Toaster } from "react-hot-toast";
import Footer from "../../components/profile/Footer";

function Homepage() {
  const { getCurrentUser, user } = useAppState();
  const { width } = useWindowSize();
  const { games } = useGames();
  const { initialRound } = useANewppState();
  const sessionRound = sessionStorage.getItem("initialRound");
  const mobileDevice = 600;
  const isMobile = width < mobileDevice;
  const { activeTab, setActiveTab } = useTabContext();
  const { imoonGames } = useImoonGames();
  const { vimPlayGames } = useVimPlayGames();

  const tabs = useMemo(
    () => [
      {
        key: "sports",
        label: "Sports",
        image: "/assets/sports.svg",
      },
      {
        key: "aviator",
        label: "Aviator",
        image: "/assets/aviator1.svg",
      },
      {
        key: "crash",
        label: "Crash",
        image: "/assets/crash.svg",
      },
      {
        key: "slots",
        label: "Slots",
        image: "/assets/slots.svg",
      },
      {
        key: "virtuals",
        label: "Virtuals",
        image: "/assets/virtuals.svg",
      },
    ],
    []
  );

  const navigate = useNavigate();

  const handleTabClick = (tabKey) => {
    if (tabKey === "aviator") {
      navigate(!user ? "/login" : "/playGame/spribe/aviator");
      return;
    }
    if (tabKey === "virtuals") {
      toast.success("Virtuals coming soon. Thank you for your patience");
      return;
    }
    setActiveTab(tabKey);
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  const tabContents = useMemo(
    () => ({
      sports: <LaunchSports key="sports" />,
      slots: (
        <>
          <div
            key="slots"
            className="grid grid-cols-3 md:grid-cols-4 xs:grid-cols-3 gap-4 overflow-x-hidden overflow-y-auto"
          >
            {vimPlayGames?.map((game, i) => (
              <VimplayBetsCard
                key={i}
                src={`${IMAGE_URL}/${game?.image}`}
                gameID={game?.gameId}
              />
            ))}
          </div>{" "}
          <Footer />
        </>
      ),
      crash: (
        <>
          <div
            key="crash"
            className="grid grid-cols-3 md:grid-cols-4 xs:grid-cols-3 gap-4 overflow-x-hidden overflow-y-auto"
          >
            {games?.map((game, i) => (
              <BetsCard
                key={i}
                src={`${IMAGE_URL}${game?.image}`}
                gameName={game?.title}
                gameAlias={game?.provider}
              />
            ))}
            {imoonGames?.map((game, i) => (
              <ImoonBetsCard
                key={i}
                src={`${IMAGE_URL}/${game?.image}`}
                gameID={game?.gameId}
              />
            ))}
            {vimPlayGames?.map((game, i) => (
              <VimplayBetsCard
                key={i}
                src={`${IMAGE_URL}/${game?.image}`}
                gameID={game?.gameId}
              />
            ))}
          </div>{" "}
          <Footer />
        </>
      ),
    }),
    [games, imoonGames, vimPlayGames]
  );

  return (
    <div className="bg-bgBody min-h-screen w-full overflow-x-auto">
      {/* <Toaster /> */}
      {initialRound == 0 && sessionRound != 1 && <PopUp />}
      <AviatorBanner />
      <Navbar />{" "}
      <div className="overflow-x-auto w-full px-2 my-4 scrollbar-hide">
        <div className="flex space-x-4 whitespace-nowrap">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabClick(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 min-w-fit rounded-full text-sm font-medium ${
                activeTab === tab.key
                  ? "bg-primary text-black"
                  : "bg-secondary text-white"
              }`}
            >
              <img src={tab.image} alt={tab.label} className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <CorouselBanner />
      <GameWinnerMarquee />
      <div className="mx-2">
        <div className={activeTab !== "sports" ? "hidden" : "block"}>
          {tabContents.sports}
        </div>
        <div className={activeTab !== "virtuals" ? "hidden" : "block"}>
          {tabContents.virtuals}
        </div>
        <div className={activeTab !== "slots" ? "hidden" : "block"}>
          {tabContents.slots}
        </div>
        <div className={activeTab !== "crash" ? "hidden" : "block"}>
          {tabContents.crash}
        </div>
      </div>
    </div>
  );
}

export default Homepage;
