/**
 * Shared render-loop state. The background reads this every frame, so it is a
 * module singleton rather than React state — sixty re-renders a second would
 * defeat the point.
 */

import type { Accent } from "./accents";

type Listener = (id: string) => void;
const listeners = new Set<Listener>();

export const play = {
  section: "home",
  accent: "grape" as Accent,
  /** Smoothed pointer, -1..1. */
  pointer: { x: 0, y: 0 },
  /** Document scroll progress, 0..1. */
  progress: 0,
  /** Entrance ramp, 0..1. */
  intro: 0,
  /**
   * Set by the cursor canvas once it mounts. Anything on the page can call it
   * to throw confetti without knowing how confetti works.
   */
  burst: undefined as ((x: number, y: number, count?: number) => void) | undefined,
};

export function celebrate(x: number, y: number, count?: number) {
  play.burst?.(x, y, count);
}

export function setSection(id: string, accent: Accent) {
  if (play.section === id) return;
  play.section = id;
  play.accent = accent;
  listeners.forEach((l) => l(id));
}

export function subscribeSection(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function getSection() {
  return play.section;
}
