const capabilities = [
  {
    number: "01",
    title: "Cellular Research",
    description:
      "Understanding cellular behavior, biological signals, and interactions at microscopic scale.",
  },
  {
    number: "02",
    title: "Precision Therapeutics",
    description:
      "Using biological understanding to explore more targeted and precise therapeutic possibilities.",
  },
  {
    number: "03",
    title: "Biological Discovery",
    description:
      "Connecting complex biological systems to uncover meaningful opportunities for research and development.",
  },
];

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="border-t border-border py-16 md:py-32 lg:py-40"
      aria-labelledby="capabilities-title"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="m-0 max-w-xs text-lg leading-relaxed text-muted">
            Three connected capabilities bring biological understanding closer
            to action.
          </p>
        </div>

        <div className="lg:col-span-8">
          <h2
            id="capabilities-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            From biological signal
            <span className="block text-muted">to meaningful possibility.</span>
          </h2>
        </div>
      </div>

      <ol className="m-0 mt-24 list-none border-t border-border p-0 lg:mt-40">
        {capabilities.map((capability) => (
          <li
            key={capability.number}
            className="flex flex-col gap-6 border-b border-border py-8 md:flex-row md:items-start md:gap-8 md:py-10"
          >
            <span className="text-xs text-accent md:w-8">
              {capability.number}
            </span>

            <h3 className="m-0 text-3xl font-medium leading-none tracking-tight text-foreground md:w-5/12 md:text-4xl lg:text-5xl">
              {capability.title}
            </h3>

            <p className="m-0 max-w-md text-base leading-relaxed text-muted md:ml-auto md:w-5/12">
              {capability.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
