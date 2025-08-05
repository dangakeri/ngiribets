import { API_URL } from "../utils/configs";

export async function launchImoonGame({ gameID, userID }) {
  const response = await fetch(`${API_URL}/imoon/launchGame`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ gameId: gameID, userID }),
  });

  if (!response.ok) {
    throw new Error("Failed to launch game");
  }

  return await response.json();
}
export async function launchVimplayGame({ gameID, userID }) {
  const response = await fetch(`${API_URL}/vimplay/launchVimplayGame`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ gameId: +gameID, userId: userID }),
  });

  if (!response.ok) {
    throw new Error("Failed to launch game");
  }

  return await response.json();
}
