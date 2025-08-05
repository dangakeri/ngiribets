import { useMutation } from "@tanstack/react-query";
import {
  launchImoonGame,
  launchVimplayGame,
} from "../services/LaunchImoonGame";

export function useLaunchImoonGame() {
  const { mutate: launchImoonGames, isPending: isLoading } = useMutation({
    mutationFn: launchImoonGame,
  });

  return { launchImoonGames, isLoading };
}
export function useLaunchVimplayGames() {
  const { mutate: LaunchVimPlay, isPending: isLoading } = useMutation({
    mutationFn: launchVimplayGame,
  });

  return { LaunchVimPlay, isLoading };
}
