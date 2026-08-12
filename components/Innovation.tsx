export function Innovation() {
  return (
    <section
      id="approach"
      className="border-t border-border py-16 md:py-32 lg:py-40"
      aria-labelledby="innovation-title"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-start-5 lg:col-span-8">
          <h2
            id="innovation-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            Biology is complex.
            <span className="block text-muted">
              Discovery shouldn&apos;t be.
            </span>
          </h2>
        </div>
      </div>

      <div className="mt-24 grid gap-16 lg:grid-cols-12 lg:gap-8 lg:mt-40">
        <div className="lg:col-span-4">
          <p className="m-0 max-w-sm text-lg leading-relaxed text-muted">
            Veyra studies the living systems beneath the visible — tracing the
            signals, relationships, and patterns that shape biological
            possibility.
          </p>
        </div>

        <div className="lg:col-span-8">
          <p className="m-0 max-w-2xl text-2xl leading-tight tracking-tight text-foreground md:text-3xl">
            We begin with attention. Understand the system first, then find a
            more precise way forward.
          </p>

          <div className="mt-16 border-t border-accent pt-6 md:mt-24 md:pt-8">
            <p className="m-0 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-3xl font-medium leading-none tracking-tight max-md:flex-col max-md:items-start max-md:gap-3 md:text-5xl">
              <span className="text-foreground">Observe</span>

              <span className="text-accent" aria-hidden="true">
                <span className="max-md:hidden">→</span>
                <span className="hidden max-md:inline">↓</span>
              </span>

              <span className="text-muted">Decode</span>

              <span className="text-accent" aria-hidden="true">
                <span className="max-md:hidden">→</span>
                <span className="hidden max-md:inline">↓</span>
              </span>

              <span className="text-muted">Transform</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
