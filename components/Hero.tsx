import { CellularVisual } from "@/components/CellularVisual";

const focus =
  "focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4";

const transition =
  "transition-[color,background-color,border-color,transform] duration-[var(--motion-standard)] ease-[var(--motion-ease)]";

export function Hero() {
  return (
    <section
      className="flex min-h-[calc(100svh-8rem)] items-center gap-[clamp(2rem,7vw,8rem)] py-10 max-[1200px]:gap-[clamp(2rem,5vw,5rem)] max-[900px]:min-h-[calc(100svh-7rem)] max-[900px]:gap-12 max-[900px]:py-12 max-[640px]:block max-[640px]:min-h-0 max-[640px]:py-16 max-[640px]:pb-8"
      aria-labelledby="hero-title"
    >
      <div className="relative z-[1] flex w-[min(56%,52rem)] flex-col justify-center pb-12 max-[900px]:w-[60%] max-[640px]:w-full max-[640px]:pb-0">
        <h1
          id="hero-title"
          className="m-0 max-w-[9.5ch] text-[clamp(4.25rem,9.5vw,10.5rem)] font-[450] leading-[0.88] tracking-[-0.09em] text-[var(--color-paper)] [text-wrap:balance] max-[640px]:max-w-[8.5ch] max-[640px]:text-[clamp(3.7rem,15.5vw,6rem)] max-[640px]:leading-[0.9]"
        >
          Engineering life
          <span className="block text-[var(--color-muted)]">
            at its smallest scale.
          </span>
        </h1>

        <div className="mt-[clamp(3rem,7vw,6rem)] flex items-end gap-[clamp(2rem,5vw,6rem)] pl-[clamp(0rem,8vw,9rem)] max-[900px]:mt-14 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-8 max-[900px]:pl-0 max-[640px]:mt-12">
          <p className="m-0 max-w-[23rem] text-[clamp(1rem,1.35vw,1.2rem)] leading-[1.6] text-[var(--color-muted)] max-[640px]:max-w-[21rem]">
            Veyra investigates the living systems beneath the visible — bringing
            cellular research, precision therapeutics, and biological discovery
            into sharper focus.
          </p>

          <div
            className="flex flex-none flex-col items-stretch gap-[0.625rem] max-[900px]:flex-row max-[640px]:w-full max-[640px]:flex-col"
            aria-label="Hero actions"
          >
            <a
              className={`inline-flex min-h-12 items-center justify-between gap-8 whitespace-nowrap rounded-[var(--radius-sm)] border border-transparent bg-[var(--color-accent)] px-4 py-3 text-[0.75rem] text-[var(--color-ink)] no-underline hover:-translate-y-0.5 hover:bg-[var(--color-paper)] ${transition} ${focus} max-[640px]:w-full`}
              href="#research"
            >
              Explore our research
              <span aria-hidden="true">↗</span>
            </a>

            <a
              className={`inline-flex min-h-12 items-center justify-between gap-8 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-line)] px-4 py-3 text-[0.75rem] text-[var(--color-muted)] no-underline hover:border-[var(--color-muted)] hover:text-[var(--color-paper)] ${transition} ${focus} max-[640px]:w-full`}
              href="#approach"
            >
              Our approach
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className="relative flex h-[min(58vw,38rem)] min-w-0 flex-1 items-start justify-center overflow-visible pt-[clamp(1rem,4vw,4rem)] max-[1200px]:h-[min(55vw,34rem)] max-[900px]:h-[min(55vw,32rem)] max-[900px]:pt-4 max-[640px]:mt-12 max-[640px]:h-[min(88vw,24rem)] max-[640px]:min-h-64 max-[640px]:items-center max-[640px]:pt-0"
        aria-label="Abstract biological cell"
      >
        <CellularVisual />
      </div>
    </section>
  );
}
