import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getAllGames,
  getAllImoonGames,
  getSportGames,
  getVmPlayGames,
} from "../services/GamesService";

export function useGames() {
  const {
    data: games,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["games"],
    queryFn: getAllGames,
  });

  return { games, isLoading, error };
}
export function useImoonGames() {
  const {
    data: imoonGames,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["imoonGames"],
    queryFn: getAllImoonGames,
  });

  return { imoonGames, isLoading, error };
}
export function useSportGames() {
  const {
    mutate: launchSport,
    isPending: isLoading,
    error,
  } = useMutation({ mutationFn: getSportGames });

  return { launchSport, isLoading, error };
}
export function useVimPlayGames() {
  const {
    data: vimPlayGames,
    isLoading,
    error,
  } = useQuery({ queryKey: ["vimPlayGames"], queryFn: getVmPlayGames });
  return { vimPlayGames, isLoading, error };
}
