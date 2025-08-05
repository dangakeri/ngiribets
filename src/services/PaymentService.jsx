// Payment Services

import { API_URL } from "../utils/configs";
import { fetchAPI } from "../utils/fetchApiRequest";

export async function depositCash({ amount, phone, userID }) {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token;

    if (!token) {
      throw new Error("Something went wrong");
    }

    const response = await fetchAPI(
      "wallet/initial_deposit",
      "POST",
      {
        amount: amount,
      },
      token
    );

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}
export async function updateBalance() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token;

    if (!token) {
      throw new Error("Something went wrong");
    }

    const response = await fetchAPI(
      "user/getCurrentUserWalletBalance",
      "GET",
      null,
      token
    );

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}

export async function withdrawCash({ withdrawAmount }) {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token;
    if (!token) {
      throw new Error("Something went wrong");
    }
    const response = await fetchAPI(
      "wallet/make_withdrawal",
      "POST",
      {
        amount: withdrawAmount,
      },
      token
    );

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}
export async function transactionHistory() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    const token = user?.token;

    if (!token) {
      throw new Error("Something went wrong");
    }
    const response = await fetchAPI(
      `wallet/getTransactions`,
      "GET",
      null,
      token
    );

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}

export async function getTransactionStatus(uniqueID) {
  try {
    const response = await fetch(`${API_URL}/wallet/getTranscationStatus`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ uniqueID: uniqueID }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message);
    }
    return data;
  } catch (error) {
    throw new Error(error);
  }
}
