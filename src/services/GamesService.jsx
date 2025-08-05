import { API_URL } from "../utils/configs";
import { fetchAPI } from "../utils/fetchApiRequest";

export async function getAllGames() {
  const response = await fetch(`${API_URL}/games/getAllGames`);

  const data = await response.json();
  console.log("This is the data for spribe", data);
  if (!response.ok) {
    throw new Error(data?.message || "Something went wrong");
  } else {
    return data?.data;
  }
}

// Generate game session
export async function generateGameSession({ game, userId }) {
  try {
    const response = await fetch(`${API_URL}/session/createGameSession`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: userId,
        game: game,
      }),
    });

    const data = await response.json();

    return data;
  } catch (error) {
    throw new Error(`Unable to launch game: ${error?.message}`);
  }
}
export async function getAllImoonGames() {
  try {
    const response = await fetchAPI(`games/getImoonGames`, "GET", null, null);

    return response?.data;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}

export async function getSportGames() {
  const userID = JSON.parse(localStorage.getItem("userID"));
  try {
    const response = await fetchAPI(
      `sports/launch`,
      "POST",
      { userId: userID },
      null
    );

    return response?.data;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}
export async function getVmPlayGames() {
  try {
    const response = await fetchAPI(
      `vimplay/getVimplayGames`,
      "GET",
      null,
      null
    );

    return response?.data;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}
