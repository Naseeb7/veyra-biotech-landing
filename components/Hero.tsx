import { CellularVisual } from "@/components/CellularVisual";

const focus =
  "focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";
const transition = "transition duration-200 ease-out";

export function Hero() {
  return (
    <section
      className="flex min-h-screen items-center gap-16 py-10 pb-12 max-lg:gap-12 max-lg:py-12 max-md:block max-md:min-h-0 max-md:py-16 max-md:pb-8"
      aria-labelledby="hero-title"
    >
      <div className="relative z-10 flex w-7/12 flex-col justify-center pb-12 max-lg:w-3/5 max-md:w-full max-md:pb-0">
        <h1
          id="hero-title"
          className="m-0 max-w-5xl text-6xl font-medium leading-none tracking-tighter text-foreground text-balance md:text-7xl lg:text-8xl xl:text-9xl"
        >
          Engineering life
          <span className="block text-muted">at its smallest scale.</span>
        </h1>

        <div className="mt-16 flex items-end gap-16 pl-24 max-lg:mt-14 max-lg:flex-col max-lg:items-start max-lg:gap-8 max-lg:pl-0 max-md:mt-12">
          <p className="m-0 max-w-sm text-lg leading-relaxed text-muted max-md:max-w-xs">
            Veyra investigates the living systems beneath the visible — bringing
            cellular research, precision therapeutics, and biological discovery
            into sharper focus.
          </p>

          <div
            className="flex flex-none flex-col gap-3 max-lg:flex-row max-md:w-full max-md:flex-col"
            aria-label="Hero actions"
          >
            <a
              href="#research"
              className={`inline-flex min-h-12 items-center justify-between gap-8 whitespace-nowrap rounded-sm border border-transparent bg-accent px-4 py-3 text-xs text-background no-underline hover:-translate-y-0.5 hover:bg-foreground ${transition} ${focus} max-md:w-full`}
            >
              Explore our research
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href="#approach"
              className={`inline-flex min-h-12 items-center justify-between gap-8 whitespace-nowrap rounded-sm border border-border px-4 py-3 text-xs text-muted no-underline hover:border-muted hover:text-foreground ${transition} ${focus} max-md:w-full`}
            >
              Our approach
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      <div
        className="relative flex min-w-0 flex-1 items-start justify-center"
        aria-label="Abstract biological cell"
      >
        <CellularVisual />
      </div>
    </section>
  );
}
