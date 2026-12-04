import { useEffect } from "react";
import { API_BASE_URL } from "../api/client";

export function useWarmApi() {
  useEffect(() => {
    const controller = new AbortController();
    // A public GET can wake the API while the visitor decides how to enter.
    void fetch(`${API_BASE_URL.replace(/\/$/, "")}/health`, {
      cache: "no-store",
      signal: controller.signal,
    }).catch(() => {});
    return () => controller.abort();
  }, []);
}
