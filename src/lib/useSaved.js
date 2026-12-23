"use client";

import { useSyncExternalStore } from "react";

// Saved hotels stay in this browser until accounts exist.
const KEY = "ghummakkad.saved";
const EVENT = "ghummakkad:saved";

function read() {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

function subscribe(onChange) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useSaved() {
  const stored = useSyncExternalStore(subscribe, read, () => "");
  const saved = stored ? stored.split(",") : [];

  function toggle(slug) {
    const next = saved.includes(slug) ? saved.filter((item) => item !== slug) : [...saved, slug];
    try {
      window.localStorage.setItem(KEY, next.join(","));
    } catch {
      // Storage is blocked, so the heart stays as it was
    }
    window.dispatchEvent(new Event(EVENT));
  }

  return { saved, toggle };
}
