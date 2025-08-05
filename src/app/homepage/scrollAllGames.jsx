import BetsCard from "../../components/games/BetsCard";
import { useGames } from "../../hooks/useGames";
import { useParams } from "react-router";
import { IMAGE_URL } from "../../utils/configs";
import Navbar from "../../components/Navbar";
import MoveBack from "../../components/MoveBack";
import CorouselBanner from "../../components/games/corouselBanner";

function ScrollAllGames() {
  const { games, isLoading } = useGames();
  const { provider } = useParams();

  return (
    <div className="bg-bgBody min-h-screen w-full overflow-x-auto">
      <MoveBack />
      <CorouselBanner />
      <div className="grid grid-cols-3 md:grid-cols-4 xs:grid-cols-3 gap-2 mx-2 lg:gap-4 lg:mx-4 overflow-x-hidden overflow-y-auto mb-20">
        {games
          ?.filter((game) => game.group_alias == provider)
          .map((game, i) => (
            <BetsCard
              key={i}
              src={`${IMAGE_URL}/games/${game?.provider}/${game?.alias}.png`}
              gameName={game?.alias}
              gameAlias={game?.provider}
            />
          ))}
      </div>
    </div>
  );
}

export default ScrollAllGames;
