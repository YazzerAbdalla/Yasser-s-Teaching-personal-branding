/**
 * @fileoverview useJson — tiny typed fetch helper for static JSON files in public/.
 * Returns `data: null` until the request resolves, and keeps a graceful fallback
 * (callers render their existing content) when the file is missing or unparseable.
 * A module-level cache dedupes concurrent fetches of the same path and avoids
 * re-fetching when a component using the same file remounts.
 */

import { useEffect, useState } from "react";

/** Hook result — `data` is null until the fetch resolves or fails. */
export interface UseJsonResult<T> {
  data: T | null;
}

/** Per-path in-flight promises so two consumers never fetch the same file twice. */
const cache = new Map<string, Promise<unknown>>();

/**
 * Fetch a static JSON file from public/ (root-absolute path).
 * @param path - root-absolute path, e.g. "/contacts.json"
 */
export function useJson<T>(path: string): UseJsonResult<T> {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    let active = true;
    setData(null);

    let promise = cache.get(path) as Promise<T> | undefined;
    if (!promise) {
      promise = fetch(path)
        .then((res) => {
          if (!res.ok) throw new Error(`Failed to load ${path}`);
          return res.json() as Promise<T>;
        })
        .catch((err) => {
          // Don't cache failures — a later mount should be allowed to retry.
          cache.delete(path);
          throw err;
        });
      cache.set(path, promise);
    }

    promise
      .then((json) => {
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