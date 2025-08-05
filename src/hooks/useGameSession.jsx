import { useMutation } from "@tanstack/react-query";
import { generateGameSession } from "../services/GamesService";

export function useGameSession() {
  const {
    mutate: launchGame,
    isPending: isLoading,
    error,
  } = useMutation({
    mutationFn: generateGameSession,
    onSuccess: (data) => {
      console.log(`Game lauched: ${data?.launchUrl}`);
    },
    onError: () => {
      console.log("Something went wrong");
    },
  });

  return { launchGame, isLoading, error };
}
