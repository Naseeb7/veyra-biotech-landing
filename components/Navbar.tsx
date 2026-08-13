"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AccessibilityControls } from "@/components/AccessibilityControls";

const navigation = [
  {
    label: "Research",
    href: "#research",
    icon: "/visuals/nav-research.svg",
  },
  {
    label: "Approach",
    href: "#approach",
    icon: "/visuals/nav-approach.svg",
  },
];

const focus =
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLElement>(null);

  const closeMenu = () => {
    setMenuOpen(false);
    requestAnimationFrame(() => toggleRef.current?.focus());
  };

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (
        target instanceof Node &&
        (toggleRef.current?.contains(target) ||
          mobileNavigationRef.current?.contains(target))
      ) {
        return;
      }

      closeMenu();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <header id="top">
      {/* Desktop navigation */}
      <div className="fixed right-6 top-1/2 z-60 hidden -translate-y-1/2 md:block lg:right-8">
        <nav aria-label="Primary navigation">
          <div className="group relative flex flex-col items-center overflow-visible rounded-full border border-foreground/15 bg-background/40 py-2 shadow-[0_8px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-500 hover:border-accent/35 hover:bg-background/50">
            {/* Brand marker */}
            <a
              href="#top"
              aria-label="Veyra home"
              data-cursor="link"
              className={`relative flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold tracking-[-0.04em] text-foreground transition-all duration-300 hover:bg-accent/10 ${focus}`}
            >
              <Image
                src="/brand-assets/v-mark.svg"
                alt=""
                width={18}
                height={18}
                aria-hidden="true"
              />
            </a>

            {/* Navigation */}
            <div className="flex flex-col items-center gap-0.5">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  data-cursor="link"
                  aria-label={item.label}
                  className={`group/item relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 hover:bg-accent/10 ${focus}`}
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={14}
                    height={14}
                    aria-hidden="true"
                    className="opacity-60 transition-opacity duration-300 group-hover/item:opacity-100"
                  />

                  {/* Hover label */}
                  <span className="pointer-events-none absolute right-12 top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-foreground/15 bg-background/60 px-3 py-1.5 text-[10px] font-medium tracking-wide text-foreground opacity-0 shadow-lg backdrop-blur-xl transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100">
                    {item.label}
                  </span>

                  {/* Hover marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-1 h-1 w-1 rounded-full bg-accent opacity-0 transition-opacity duration-300 group-hover/item:opacity-100"
                  />
                </a>
              ))}
            </div>

            <div className="my-1.5 h-px w-5 bg-accent/15" />

            {/* CTA */}
            <a
              href="#research"
              data-cursor="button"
              aria-label="Explore research"
              className={`group/cta relative flex h-10 w-10 items-center justify-center rounded-full text-accent transition-all duration-300 hover:bg-accent/10 ${focus}`}
            >
              <span
                aria-hidden="true"
                className="text-base transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5"
              >
                ↗
              </span>

              <span className="pointer-events-none absolute right-12 top-1/2 -translate-y-1/2 translate-x-2 whitespace-nowrap rounded-full border border-foreground/15 bg-background/60 px-3 py-1.5 text-[10px] font-medium tracking-wide text-foreground opacity-0 shadow-lg backdrop-blur-xl transition-all duration-300 group-hover/cta:translate-x-0 group-hover/cta:opacity-100">
                Explore research
              </span>
            </a>

            {/* Ambient accent edge */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-px top-1/2 h-8 w-px -translate-y-1/2 bg-accent/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          </div>
        </nav>

        <div className="mt-2 flex justify-center">
          <AccessibilityControls id="desktop-accessibility-panel" />
        </div>
      </div>

      {/* Mobile navigation */}
      <div className="fixed right-4 top-4 z-60 md:hidden">
        <button
          ref={toggleRef}
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
          className={`flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-background/40 text-foreground shadow-[0_8px_40px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-300 hover:border-accent/35 hover:bg-background/55 ${focus}`}
        >
          <span className="relative flex h-4 w-4 items-center justify-center">
            <span
              className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
                menuOpen ? "rotate-45" : "-translate-y-0.75"
              }`}
            />
            <span
              className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
                menuOpen ? "-rotate-45" : "translate-y-0.75"
              }`}
            />
          </span>
        </button>

        <nav
          ref={mobileNavigationRef}
          id="mobile-navigation"
          aria-label="Primary navigation"
          aria-hidden={!menuOpen}
          inert={!menuOpen}
          className={`absolute right-0 top-14 w-64 origin-top-right rounded-2xl border border-foreground/15 bg-background/40 p-2 shadow-[0_20px_70px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-300 ${
            menuOpen
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-95 opacity-0"
          }`}
        >
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-sm font-semibold tracking-[-0.03em] text-foreground">
              Veyra
            </span>
          </div>

          <div className="my-1.5 h-px bg-accent/15" />

          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              data-cursor="link"
              onClick={closeMenu}
              className={`group flex items-center gap-3 rounded-xl px-3 py-3.5 transition-colors duration-200 hover:bg-accent/10 ${focus}`}
            >
              <Image
                src={item.icon}
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
                className="opacity-70 transition-opacity duration-200 group-hover:opacity-100"
              />

              <span className="text-sm text-muted transition-colors group-hover:text-foreground">
                {item.label}
              </span>

              <span className="ml-auto text-xs text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent">
                →
              </span>
            </a>
          ))}

          <div className="my-1.5 h-px bg-accent/15" />

          <a
            href="#research"
            data-cursor="button"
            onClick={closeMenu}
            className={`group flex items-center justify-between rounded-xl px-3 py-3.5 text-sm text-accent transition-colors duration-200 hover:bg-accent/10 ${focus}`}
          >
            <span>Explore research</span>

            <span className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>

          <div className="my-1.5 h-px bg-accent/15" />

          <AccessibilityControls id="mobile-accessibility-panel" mobile />
        </nav>
      </div>
    </header>
  );
}
