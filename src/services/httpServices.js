import axios from "axios";
import { signOut } from "next-auth/react";

// console.log("httpServices Base_URL:", process.env.NEXT_PUBLIC_API_BASE_URL);

const instance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 50000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// Browser calls: the API says the login is no longer valid -> sign out and go to the home page.
let leaving = false;
instance.interceptors.response.use(
  (res) => res,
  (error) => {
    const expired =
      error?.response?.status === 401 &&
      /session expired/i.test(String(error?.response?.data?.message || ""));
    if (expired && typeof window !== "undefined" && !leaving) {
      leaving = true;
      signOut({ redirect: false })
        .catch(() => {})
        .finally(() => window.location.replace("/"));
    }
    return Promise.reject(error);
  },
);

export const setToken = (token) => {
  // console.log("token", token);
  if (token) {
    instance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete instance.defaults.headers.common["Authorization"];
  }
};

const responseBody = (response) => response.data;

const requests = {
  get: (url, body) => instance.get(url, body).then(responseBody),
  post: (url, body, headers) =>
    instance.post(url, body, headers).then(responseBody),
  put: (url, body) => instance.put(url, body).then(responseBody),
};

export default requests;
