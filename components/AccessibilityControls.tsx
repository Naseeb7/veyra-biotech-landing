"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useA11yPreferences } from "@/components/A11yPreferences";

type AccessibilityControlsProps = {
  id: string;
  mobile?: boolean;
};

const focus =
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";

export function AccessibilityControls({
  id,
  mobile = false,
}: AccessibilityControlsProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    reduceMotion,
    largerText,
    highContrast,
    setMotionOverride,
    setLargerText,
    setHighContrast,
    reset,
  } = useA11yPreferences();

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (
        target instanceof Node &&
        (triggerRef.current?.contains(target) || panelRef.current?.contains(target))
      ) {
        return;
      }

      close();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, open]);

  const controlClasses =
    "flex min-h-11 w-full items-center justify-between gap-3 rounded-sm px-3 py-2 text-left text-xs text-muted transition-colors hover:bg-accent/10 hover:text-foreground";
  const pressedClasses = "text-foreground";

  return (
    <div className={cn("relative", mobile && "w-full")}>
      <button
        ref={triggerRef}
        type="button"
        data-cursor="link"
        aria-label="Accessibility settings"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
        className={cn(
          focus,
          mobile
            ? "flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-3.5 text-sm text-muted transition-colors hover:bg-accent/10 hover:text-foreground"
            : "flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-background/40 text-accent shadow-[0_8px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-300 hover:border-accent/35 hover:bg-background/55",
        )}
      >
        <span aria-hidden="true" className="text-sm">Aa</span>
        {mobile && <span>Accessibility</span>}
      </button>

      <div
        ref={panelRef}
        id={id}
        role="dialog"
        aria-label="Accessibility settings"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          "z-70 rounded-2xl border border-foreground/15 bg-background/70 p-3 shadow-[0_20px_70px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-200",
          mobile
            ? "absolute left-0 right-0 top-full z-70 mt-2 w-full origin-top"
            : "absolute bottom-0 right-12 w-64 origin-bottom-right",
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-1 scale-95 opacity-0",
        )}
      >
        <div className="mb-2 px-3 py-2 text-xs font-medium text-foreground">
          Accessibility
        </div>

        <button
          type="button"
          aria-pressed={reduceMotion}
          onClick={() => setMotionOverride(reduceMotion ? "full" : "reduce")}
          className={cn(controlClasses, reduceMotion && pressedClasses)}
        >
          <span>Reduce motion</span>
          <span aria-hidden="true">{reduceMotion ? "On" : "Off"}</span>
        </button>

        <button
          type="button"
          aria-pressed={largerText}
          onClick={() => setLargerText(!largerText)}
          className={cn(controlClasses, largerText && pressedClasses)}
        >
          <span>Larger text</span>
          <span aria-hidden="true">{largerText ? "On" : "Off"}</span>
        </button>

        <button
          type="button"
          aria-pressed={highContrast}
          onClick={() => setHighContrast(!highContrast)}
          className={cn(controlClasses, highContrast && pressedClasses)}
        >
          <span>High contrast</span>
          <span aria-hidden="true">{highContrast ? "On" : "Off"}</span>
        </button>

        <button
          type="button"
          onClick={reset}
          className={cn(
            focus,
            "mt-2 min-h-11 w-full rounded-sm border-t border-border px-3 py-2 text-left text-xs text-muted transition-colors hover:text-foreground",
          )}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
