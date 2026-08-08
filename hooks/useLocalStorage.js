"use client";

import { useState, useCallback } from "react";

function readValue(key, initialValue) {
  if (typeof window === "undefined") return initialValue;
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : initialValue;
  } catch {
    return initialValue;
  }
}

// Generic localStorage-backed state hook, used for small pieces of UI state
// (e.g. "has the user dismissed X") that don't belong in QueueContext.
// Reads synchronously via lazy useState init (safe: this hook is always used
// inside "use client" components, and falls back to initialValue during SSR).
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readValue(key, initialValue));

  const update = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // storage unavailable -- state still updates in-memory
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, update];
}
