import { CellularVisual } from "@/components/CellularVisual";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      className="flex min-h-screen items-center gap-16 py-10 pb-12 max-[1100px]:flex-col max-[1100px]:gap-12 max-[1100px]:py-12 max-md:min-h-0 max-md:py-16 max-md:pb-8"
      aria-labelledby="hero-title"
    >
      <div className="relative z-10 flex w-7/12 flex-col justify-center pb-12 max-[1100px]:w-full max-[1100px]:pb-0">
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
            <Button
              href="#research"
              className="max-md:w-full"
              variant="primary"
            >
              Explore our research
              <span aria-hidden="true">↗</span>
            </Button>

            <Button
              href="#approach"
              className="max-md:w-full"
              variant="secondary"
            >
              Our approach
              <span aria-hidden="true">↓</span>
            </Button>
          </div>
        </div>
      </div>

      <div
        className="relative flex min-w-0 flex-1 items-start justify-center max-[1100px]:w-full max-[1100px]:max-w-3xl"
        aria-label="Abstract biological cell"
      >
        <CellularVisual />
      </div>
    </section>
  );
}
