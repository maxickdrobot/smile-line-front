import { apiFetch } from "@/hooks/apiFetch";

export const registerUser = (data) =>
  apiFetch("/users/register", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const loginUser = (data) =>
  apiFetch("/users/login", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const logoutUser = () =>
  apiFetch("/users/logout", {
    method: "POST",
  });

export const getMe = () => apiFetch("/users/me");
