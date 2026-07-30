"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Accent } from "./accents";
import { setSection } from "./play-state";

const neverChanges = () => () => {};

/**
 * Media queries read through useSyncExternalStore so the server snapshot is
 * explicit and no state is set inside an effect.
 */
export function useMediaQuery(query: string, fallback = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => fallback,
  );
}

export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** True once hydrated — guards WebGL and window access during SSR. */
export function useMounted() {
  return useSyncExternalStore(
    neverChanges,
    () => true,
    () => false,
  );
}

/**
 * Watches every section and reports the one filling most of the viewport,
 * driving the nav highlight and the background colour together.
 */
export function useScrollSpy(items: readonly { id: string; accent: Accent }[]) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const seen = new Map<string, number>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          seen.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0),
        );

        let bestId = "";
        let bestRatio = 0;
        seen.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (!bestId) return;
        const item = items.find((i) => i.id === bestId);
        if (!item) return;

        setActive(bestId);
        setSection(bestId, item.accent);
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85] },
    );

    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, [items]);

  return active;
}

/**
 * Fires once when an element first scrolls into view. The element is handed to
 * the callback so it never has to reach back through the ref it just created.
 */
export function useOnceInView<T extends HTMLElement>(onEnter: (el: T) => void) {
  const ref = useRef<T>(null);
  const fired = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          onEnter(el);
        }
      },
      { threshold: 0.5 },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [onEnter]);

  return ref;
}
