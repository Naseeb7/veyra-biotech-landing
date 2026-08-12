"use client";

import { useState } from "react";

const navigation = [
  { label: "Research", href: "#research" },
  { label: "Our approach", href: "#approach" },
];

const transition = "transition duration-200 ease-out";
const focus =
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-10">
      <nav
        className="flex min-h-13 items-center justify-between gap-8"
        aria-label="Primary navigation"
      >
        <a
          className={`inline-flex items-baseline gap-2.5 text-foreground no-underline ${focus}`}
          href="#top"
          aria-label="Veyra home"
        >
          <span className="text-xl font-semibold tracking-tight">Veyra</span>
          <span className="text-xs font-medium uppercase tracking-widest text-muted max-md:hidden">
            Biotechnologies
          </span>
        </a>

        <div className="ml-auto flex items-center gap-12 max-lg:hidden">
          {navigation.map((item) => (
            <a
              className={`text-xs text-muted no-underline hover:text-foreground ${focus}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          className={`inline-flex min-h-11 items-center justify-between gap-4 rounded-sm border border-border px-3 py-2 pl-4 text-xs text-foreground no-underline hover:border-accent hover:text-accent max-lg:hidden ${transition} ${focus}`}
          href="#research"
        >
          <span>Explore research</span>
          <span aria-hidden="true">↗</span>
        </a>

        <button
          className={`hidden h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-sm border border-border bg-transparent text-foreground max-lg:flex ${focus}`}
          type="button"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="block h-px w-4 bg-current" />
          <span className="block h-px w-4 bg-current" />
        </button>
      </nav>

      <div
        className={menuOpen ? "hidden flex-col gap-1 py-5 pb-2 max-lg:flex" : "hidden"}
        id="mobile-navigation"
      >
        {navigation.map((item) => (
          <a
            className={`flex min-h-13 items-center justify-between border-b border-border py-3 text-muted no-underline hover:text-foreground ${focus}`}
            href={item.href}
            key={item.href}
            onClick={() => setMenuOpen(false)}
          >
            <span>{item.label}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
        <a
          className={`mt-3 inline-flex min-h-13 items-center justify-between gap-4 rounded-sm border border-border px-4 py-3 text-xs text-foreground no-underline hover:border-accent hover:text-accent ${transition} ${focus}`}
          href="#research"
          onClick={() => setMenuOpen(false)}
        >
          Explore our research
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
