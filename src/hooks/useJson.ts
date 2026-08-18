/**
 * @fileoverview useJson — tiny typed fetch helper for static JSON files in public/.
 * Returns `data: null` until the request resolves, and keeps a graceful fallback
 * (callers render their existing content) when the file is missing or unparseable.
 */

import { useEffect, useState } from "react";

/** Hook result — `data` is null until the fetch resolves or fails. */
export interface UseJsonResult<T> {
  data: T | null;
}

/**
 * Fetch a static JSON file from public/ (root-absolute path).
 * @param path - root-absolute path, e.g. "/contacts.json"
 */
export function useJson<T>(path: string): UseJsonResult<T> {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    let active = true;
    setData(null);

    fetch(path)
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load ${path}`);
        return res.json();
      })
      .then((json: T) => {
        if (active) setData(json);
      })
      .catch(() => {
        /* optional public JSON — keep the caller's fallback content */
      });

    return () => {
      active = false;
    };
  }, [path]);

  return { data };
}
