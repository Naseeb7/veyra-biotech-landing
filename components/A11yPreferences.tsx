"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useEffect,
  useSyncExternalStore,
} from "react";

const MOTION_KEY = "veyra-a11y-motion";
const TEXT_KEY = "veyra-a11y-text";
const CONTRAST_KEY = "veyra-a11y-contrast";

type MotionOverride = "system" | "reduce" | "full";

type Snapshot = {
  browserReducedMotion: boolean;
  motionOverride: MotionOverride;
  largerText: boolean;
  highContrast: boolean;
};

type A11yPreferences = {
  reduceMotion: boolean;
  largerText: boolean;
  highContrast: boolean;
  motionOverride: MotionOverride;
  setMotionOverride: (value: MotionOverride) => void;
  setLargerText: (value: boolean) => void;
  setHighContrast: (value: boolean) => void;
  reset: () => void;
};

const A11yPreferencesContext = createContext<A11yPreferences | null>(null);

const defaultSnapshot: Snapshot = {
  browserReducedMotion: false,
  motionOverride: "system",
  largerText: false,
  highContrast: false,
};

let snapshot = defaultSnapshot;
let initialized = false;
let motionQuery: MediaQueryList | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function updateSnapshot(next: Partial<Snapshot>) {
  snapshot = { ...snapshot, ...next };
  emit();
}

function initializeStore() {
  if (initialized || typeof window === "undefined") return;

  initialized = true;
  motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  motionQuery.addEventListener("change", () => {
    updateSnapshot({ browserReducedMotion: motionQuery?.matches ?? false });
  });

  try {
    const storedMotion = window.localStorage.getItem(MOTION_KEY);
    updateSnapshot({
      browserReducedMotion: motionQuery.matches,
      motionOverride:
        storedMotion === "reduce" || storedMotion === "full"
          ? storedMotion
          : "system",
      largerText: window.localStorage.getItem(TEXT_KEY) === "large",
      highContrast: window.localStorage.getItem(CONTRAST_KEY) === "high",
    });
  } catch {
    updateSnapshot({ browserReducedMotion: motionQuery.matches });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  initializeStore();
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return defaultSnapshot;
}

export function A11yPreferencesProvider({ children }: { children: ReactNode }) {
  const current = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.a11yMotion = current.motionOverride;
    root.dataset.a11yText = current.largerText ? "large" : "default";
    root.dataset.a11yContrast = current.highContrast ? "high" : "default";
  }, [current]);

  const preferences = useMemo<A11yPreferences>(
    () => ({
      reduceMotion:
        current.motionOverride === "reduce" ||
        (current.motionOverride === "system" && current.browserReducedMotion),
      largerText: current.largerText,
      highContrast: current.highContrast,
      motionOverride: current.motionOverride,
      setMotionOverride: (value) => {
        try {
          if (value === "system") window.localStorage.removeItem(MOTION_KEY);
          else window.localStorage.setItem(MOTION_KEY, value);
        } catch {
          // Preferences remain available for the current session.
        }
        updateSnapshot({ motionOverride: value });
      },
      setLargerText: (value) => {
        try {
          if (value) window.localStorage.setItem(TEXT_KEY, "large");
          else window.localStorage.removeItem(TEXT_KEY);
        } catch {
          // Preferences remain available for the current session.
        }
        updateSnapshot({ largerText: value });
      },
      setHighContrast: (value) => {
        try {
          if (value) window.localStorage.setItem(CONTRAST_KEY, "high");
          else window.localStorage.removeItem(CONTRAST_KEY);
        } catch {
          // Preferences remain available for the current session.
        }
        updateSnapshot({ highContrast: value });
      },
      reset: () => {
        try {
          window.localStorage.removeItem(MOTION_KEY);
          window.localStorage.removeItem(TEXT_KEY);
          window.localStorage.removeItem(CONTRAST_KEY);
        } catch {
          // Preferences remain available for the current session.
        }
        updateSnapshot({
          motionOverride: "system",
          largerText: false,
          highContrast: false,
        });
      },
    }),
    [current],
  );

  return (
    <A11yPreferencesContext.Provider value={preferences}>
      {children}
    </A11yPreferencesContext.Provider>
  );
}

export function useA11yPreferences() {
  const context = useContext(A11yPreferencesContext);

  if (!context) {
    throw new Error(
      "useA11yPreferences must be used within A11yPreferencesProvider",
    );
  }

  return context;
}
