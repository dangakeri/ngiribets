import { headers as plainHeader } from "./apiRequest";
import { API_URL } from "./configs";

export const fetchAPI = async (
  url,
  method = "GET",
  data = null,
  token = null
) => {
  try {
    const headers = { "Content-Type": "application/json" };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const options = {
      method,
      headers,
    };

    if (data) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_URL}/${url}`, options);
    if (response.status === 401 || response.status === 403) {
      // logout(); // clear session/localStorage/context
      return { error: "Unauthorized or forbidden. Logged out." };
    }
    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result?.message ?? result?.error ?? "Something went wrong"
      );
    }

    return result;
  } catch (error) {
    return { error: error.message };
  }
};
