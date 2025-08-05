import BetsCard from "../../components/games/BetsCard";
import { useGames, useImoonGames } from "../../hooks/useGames";
import { useLocation } from "react-router-dom";
import { useParams } from "react-router";
import { IMAGE_URL } from "../../utils/configs";
import MoveBack from "../../components/MoveBack";
import CorouselBanner from "../../components/games/corouselBanner";
import ImoonBetsCard from "../../components/games/imoon/ImoonBetsCard";

function ViewAllGames() {
  const { games: allGames } = useGames();
  const { imoonGames } = useImoonGames();
  const { provider } = useParams();

  const location = useLocation();

  const stateGames = location.state;


  let games;

  games = provider === "imoon" ? imoonGames : allGames;


  return (
    <div className="bg-bgBody min-h-screen w-full overflow-x-auto">
      <MoveBack />
      <CorouselBanner />
      {!stateGames && (
        <div className="grid grid-cols-3 md:grid-cols-4 xs:grid-cols-3 gap-4 m-4 overflow-x-hidden overflow-y-auto mb-20">
          {provider === "imoon"
            ? games?.map((game, i) => (
                <ImoonBetsCard
                  key={i}
                  src={`${IMAGE_URL}${game?.image}`}
                  gameTitle={game?.title}
                  gameID={game?.gameId}
                />
              ))
            : games
                ?.filter((game) => game.provider == provider)
                .map((game, i) => (
                  <BetsCard
                    key={i}
                    src={`${IMAGE_URL}/games/${game?.provider}/${game?.alias}.png`}
                    gameName={game?.alias}
                    gameAlias={game?.provider}
                  />
                ))}
        </div>
      )}

      {stateGames && (
        <div className="grid grid-cols-3 md:grid-cols-4 xs:grid-cols-3 gap-4 m-4 overflow-x-hidden overflow-y-auto mb-20">
          {stateGames
            ?.filter((game) => game?.alias == "aviator")
            .map((game, i) => (
              <BetsCard
                key={i}
                src={`${IMAGE_URL}/games/${game?.provider}/${game?.alias}.png`}
                gameName={game?.alias}
                gameAlias={game?.provider}
              />
            ))}

          {stateGames.slice(1, -1).map((game, i) => (
            <ImoonBetsCard
              key={i}
              src={`https://backend.wekabet.bet/${game?.image}`}
              gameID={game?.gameId}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewAllGames;
