import { Button } from "@/components/ui/Button";

export function FinalCta() {
  return (
    <section
      id="final-cta"
      className="border-t border-border py-20 md:py-40 lg:py-48"
      aria-labelledby="final-cta-title"
    >
      <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-20">
        <div className="lg:w-3/5">
          <p className="m-0 mb-8 text-xs uppercase tracking-[0.2em] text-accent">
            Look deeper
          </p>

          <h2
            id="final-cta-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-7xl lg:text-8xl"
          >
            The next breakthrough starts at the smallest scale.
          </h2>

          <p className="m-0 mt-10 max-w-xl text-lg leading-relaxed text-muted md:mt-12">
            See living systems more precisely, and move biological discovery
            forward with greater intention.
          </p>
        </div>

        <div className="lg:flex-1 lg:justify-items-end">
          <Button
            href="#research"
            variant="primary"
            size="large"
            className="group flex w-full max-w-md flex-col items-start justify-between gap-12 p-8 text-left md:p-10 lg:min-h-72 lg:p-12"
            icon={
              <span
                aria-hidden="true"
                className="self-end text-4xl transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            }
          >
            <span className="text-xl md:text-2xl">Explore our research</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
