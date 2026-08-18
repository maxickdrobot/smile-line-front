import { ERROR_MESSAGES } from "../constants/errorMessages";

export const apiFetch = async (url, options = {}) => {
  const isFormData = options.body instanceof FormData;

  try {
    const res = await fetch(`http://localhost:3000/api${url}`, {
      credentials: "include",
      ...options,
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        ...(options.headers || {}),
      },
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw {
        status: res.status,
        message: ERROR_MESSAGES[data.code || "NETWORK_ERROR"],
        code: data.code || "NETWORK_ERROR",
        data,
      };
    }

    return data;
  } catch (error) {
    throw {
      status: error.status,
      message: ERROR_MESSAGES[error.code || "NETWORK_ERROR"],
      code: error.code || "NETWORK_ERROR",
    };
  }
};
