"use client";

import { useSyncExternalStore } from "react";

// A no-op subscribe — these snapshots never change after hydration.
const noop = () => () => {};

/**
 * True only after client hydration, WITHOUT a setState-in-effect (which the
 * project's React lint rules forbid). Uses useSyncExternalStore so the server
 * snapshot is `false` and the client snapshot is `true`.
 */
export function useMounted() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/**
 * Reactive matchMedia that also avoids setState-in-effect. Returns `false` on
 * the server so SSR/CSR markup agree, then the real value on the client.
 */
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
