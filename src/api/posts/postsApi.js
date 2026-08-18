import { apiFetch } from "@/hooks/apiFetch";

export const postsApi = {
  deletePost: (postId) => {
    return apiFetch(`/posts/${postId}`, {
      method: "DELETE",
    });
  },
  createPost: async (formData) => {
    const response = await apiFetch("/posts", {
      method: "POST",
      body: formData,
    });
    console.log(response.data || response);

    return response.data || response;
  },
  likePost: (postId) => {
    return apiFetch(`/posts/${postId}/like`, {
      method: "POST",
    });
  },
  unlikePost: (postId) => {
    return apiFetch(`/posts/${postId}/like`, {
      method: "DELETE",
    });
  },
  createComment: (postId, data) => {
    return apiFetch(`/posts/${postId}/comments`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  },
  getComments: (postId, pageNumber = 1, limit = 5) => {
    return apiFetch(`/posts/${postId}/comments?page=${pageNumber}&limit=${limit}`, {
      method: "GET",
    });
  },
  deleteComment: (commentId) => {
    return apiFetch(`/posts/comments/${commentId}`, {
      method: "DELETE",
    });
  },
};
