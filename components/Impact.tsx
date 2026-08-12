export function Impact() {
  return (
    <section
      id="impact"
      className="border-t border-border py-16 md:py-32"
      aria-labelledby="impact-title"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="m-0 max-w-xs text-lg leading-relaxed text-muted">
            A clearer view of living systems opens a more precise way forward.
          </p>
        </div>

        <div className="lg:col-span-8">
          <h2
            id="impact-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            Understanding life more precisely
            <span className="block text-muted">
              makes better intervention possible.
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
