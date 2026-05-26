export const apiFetch = async (url, options = {}) => {
  const res = await fetch(`http://localhost:3000/api${url}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw {
      status: res.status,
      message: data.message || "Request error",
      code: data.code || "NETWORK_ERROR",
      data,
    };
  }

  return data;
};
