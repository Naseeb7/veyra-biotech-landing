"use client";

import { useState } from "react";

const navigation = [
  { label: "Research", href: "#research" },
  { label: "Our approach", href: "#approach" },
];

const transition =
  "transition-[color,background-color,border-color,transform] duration-[var(--motion-standard)] ease-[var(--motion-ease)]";
const focus = "focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="relative z-[2]">
      <nav
        className="flex min-h-[3.25rem] items-center justify-between gap-[var(--space-4)]"
        aria-label="Primary navigation"
      >
        <a
          className={`inline-flex items-baseline gap-[0.65rem] text-[var(--color-paper)] no-underline ${focus}`}
          href="#top"
          aria-label="Veyra home"
        >
          <span className="text-[1.25rem] font-semibold tracking-[-0.06em]">Veyra</span>
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.12em] text-[var(--color-subtle)] max-[640px]:hidden">
            Biotechnologies
          </span>
        </a>

        <div className="ml-auto flex items-center gap-[clamp(1.5rem,3vw,3rem)] max-[900px]:hidden">
          {navigation.map((item) => (
            <a
              className={`text-[0.75rem] text-[var(--color-muted)] no-underline hover:text-[var(--color-paper)] ${focus}`}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          className={`inline-flex min-h-[2.75rem] items-center justify-between gap-4 rounded-[var(--radius-sm)] border border-[var(--color-line)] px-3 py-2 pl-4 text-[0.75rem] text-[var(--color-paper)] no-underline hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] max-[900px]:hidden ${transition} ${focus}`}
          href="#research"
        >
          <span>Explore research</span>
          <span aria-hidden="true">↗</span>
        </a>

        <button
          className={`hidden h-[2.75rem] w-[2.75rem] flex-col items-center justify-center gap-[0.35rem] rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-transparent text-[var(--color-paper)] max-[900px]:flex ${focus}`}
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
        className={
          menuOpen
            ? "hidden flex-col gap-1 py-5 pb-2 max-[900px]:flex"
            : "hidden"
        }
        id="mobile-navigation"
      >
        {navigation.map((item) => (
          <a
            className={`flex min-h-[3.25rem] items-center justify-between border-b border-[var(--color-line)] py-3 text-[var(--color-muted)] no-underline hover:text-[var(--color-paper)] ${focus}`}
            href={item.href}
            key={item.href}
            onClick={() => setMenuOpen(false)}
          >
            <span>{item.label}</span>
            <span aria-hidden="true">↗</span>
          </a>
        ))}
        <a
          className={`mt-3 inline-flex min-h-[3.25rem] items-center justify-between gap-4 rounded-[var(--radius-sm)] border border-[var(--color-line)] px-4 py-3 text-[0.75rem] text-[var(--color-paper)] no-underline hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] ${transition} ${focus}`}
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
