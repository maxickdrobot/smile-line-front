import { apiFetch } from "@/hooks/apiFetch";

export const friendApi = {
  sendRequest: (userId) =>
    apiFetch(`/friends/request/${userId}`, {
      method: "POST",
    }),

  acceptRequest: (requestId) =>
    apiFetch(`/friends/accept/${requestId}`, {
      method: "POST",
    }),

  rejectRequest: (requestId) =>
    apiFetch(`/friends/reject/${requestId}`, {
      method: "POST",
    }),

  cancelRequest: (userId) =>
    apiFetch(`/friends/request/${userId}`, {
      method: "DELETE",
    }),

  removeFriend: (userId) =>
    apiFetch(`/friends/${userId}`, {
      method: "DELETE",
    }),
};
