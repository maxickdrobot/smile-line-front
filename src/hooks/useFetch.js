import { useEffect, useState, useCallback } from "react";
import { ERROR_MESSAGES } from "@/constants/errorMessages";

export function useFetch(url, options) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [trigger, setTrigger] = useState(0);

  const refetch = useCallback(() => {
    setTrigger((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(url, {
          ...options,
          credentials: "include",
          signal: controller.signal,
        });

        let data = {};
        try {
          data = await res.json();
        } catch {
          data = {};
        }

        if (!res.ok) {
          const code = data?.code || "NETWORK_ERROR";

          throw {
            code,
            message: ERROR_MESSAGES[code],
            status: res.status,
          };
        }

        setResult(data);
      } catch (err) {
        if (err?.name === "AbortError") return;

        const code = err?.code || "NETWORK_ERROR";

        setError({
          code,
          message: ERROR_MESSAGES[code] || "Unknown error",
          status: err?.status || 0,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [url, options, trigger]);

  return { result, loading, error, refetch };
}
