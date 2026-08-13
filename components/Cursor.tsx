"use client";

import { useEffect, useRef, useState } from "react";

type CursorState = "default" | "link" | "button";

export function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef<CursorState>("default");
  const interactiveTargetRef = useRef<Element | null>(null);

  const [state, setState] = useState<CursorState>("default");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!mediaQuery.matches || reducedMotionQuery.matches) return;

    const root = document.documentElement;
    const cursor = cursorRef.current;

    if (!cursor) return;

    const setCursorState = (nextState: CursorState) => {
      if (stateRef.current === nextState) return;

      stateRef.current = nextState;
      setState(nextState);
    };

    const setVisible = (visible: boolean) => {
      cursor.style.opacity = visible ? "1" : "0";

      if (visible) {
        root.classList.add("cursor-none");
      } else {
        root.classList.remove("cursor-none");
      }
    };

    const updateState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        interactiveTargetRef.current = null;
        setCursorState("default");
        return;
      }

      if (target.closest("nav")) {
        interactiveTargetRef.current = target.closest("nav");
        setCursorState("default");
        return;
      }

      const interactiveTarget =
        target.closest<HTMLElement>("[data-cursor]") ?? target.closest("a");

      if (interactiveTarget === interactiveTargetRef.current) {
        return;
      }

      interactiveTargetRef.current = interactiveTarget;

      if (!interactiveTarget) {
        setCursorState("default");
        return;
      }

      setCursorState(
        interactiveTarget.dataset.cursor === "button" ? "button" : "link",
      );
    };
    const handlePointerMove = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;

      updateState(event.target);
      setVisible(true);
    };

    const handlePointerOut = (event: MouseEvent) => {
      if (!event.relatedTarget) {
        interactiveTargetRef.current = null;
        setVisible(false);
        setCursorState("default");
      }
    };

    const handleWindowBlur = () => {
      interactiveTargetRef.current = null;
      setVisible(false);
      setCursorState("default");
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("mouseout", handlePointerOut);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mouseout", handlePointerOut);
      window.removeEventListener("blur", handleWindowBlur);
      root.classList.remove("cursor-none");
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-100 flex items-center justify-center rounded-full opacity-0 transition-[width,height,background-color,color,opacity] duration-200 ease-out ${
        state === "link"
          ? "h-3 w-3 bg-foreground"
          : state === "button"
            ? "h-12 w-12 bg-background text-foreground"
            : "h-2 w-2 bg-foreground text-background"
      }`}
    >
      {state === "button" && <span className="text-sm">↗</span>}
    </div>
  );
}
