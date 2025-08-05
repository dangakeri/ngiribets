import { fetchAPI } from "../utils/fetchApiRequest";

export async function logIn({ phone, password }) {
  try {
    const response = await fetchAPI("user/login", "POST", {
      phone: phone,
      password: password,
    });

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}
export async function register({ phone, password }) {
  try {
    const response = await fetchAPI("user/create-account", "POST", {
      phone: phone,
      password: password,
    });

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}

export async function forgotPassword({ phone }) {
  try {
    const response = await fetchAPI("user/forgot-password", "POST", {
      phone: phone,
    });

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}

export async function resetPassword({ phone, otp, newPassword }) {
  try {
    const response = await fetchAPI("user/reset-password", "POST", {
      phone: phone,
      otp: otp,
      newPassword: newPassword,
    });

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}

export async function deleteAccount() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = user?.token;

  try {
    if (!token) {
      throw new Error("Something went wrong");
    }
    const response = await fetchAPI(
      "user/delete-account",
      "DELETE",
      null,
      token
    );

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}
export async function logOut() {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = user?.token;

  try {
    if (!token) {
      throw new Error("Something went wrong");
    }
    const response = await fetchAPI("user/logOut", "POST", null, token);

    return response;
  } catch (error) {
    throw new Error(error?.message || "Something went wrong");
  }
}
