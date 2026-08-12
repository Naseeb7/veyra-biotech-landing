import Image from "next/image";

const stages = [
  {
    number: "01",
    title: "Observe",
    description: "Understanding cellular behavior and biological signals.",
  },
  {
    number: "02",
    title: "Decode",
    description: "Identifying meaningful relationships within complex systems.",
  },
  {
    number: "03",
    title: "Transform",
    description: "Turning insight into more precise therapeutic possibilities.",
  },
];

export function Research() {
  return (
    <section
      id="research"
      className="border-t border-border py-16 md:py-32 lg:py-40"
      aria-labelledby="research-title"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="m-0 max-w-xs text-lg leading-relaxed text-muted">
            We move from living signal to biological understanding — with
            precision at every step.
          </p>
        </div>

        <div className="lg:col-span-8">
          <h2
            id="research-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            The system reveals
            <span className="block text-muted">the way forward.</span>
          </h2>
        </div>
      </div>

      <div className="mt-24 flex items-center gap-12 max-[1100px]:flex-col max-[1100px]:items-stretch max-[1100px]:gap-12 lg:mt-32 lg:gap-20">
        <ol className="m-0 w-[40%] max-w-md list-none p-0 max-[1100px]:w-full">
          {stages.map((stage, index) => (
            <li
              key={stage.number}
              className="border-t border-border py-6 last:border-b md:py-8"
            >
              <div className="flex gap-6 md:gap-8">
                <span className="pt-1 text-xs text-accent">{stage.number}</span>

                <div>
                  <h3 className="m-0 text-3xl font-medium leading-none tracking-tight text-foreground md:text-4xl">
                    {stage.title}
                  </h3>

                  <p className="m-0 mt-4 max-w-xs text-base leading-relaxed text-muted">
                    {stage.description}
                  </p>
                </div>
              </div>

              {index < stages.length - 1 && (
                <span
                  className="ml-1 mt-6 block h-6 w-px bg-accent md:ml-2 md:mt-8"
                  aria-hidden="true"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="flex flex-1 justify-end max-[1100px]:w-full" aria-hidden="true">
          <Image
            src="/visuals/research-observe-decode-transform.svg"
            alt=""
            width={900}
            height={500}
            className="h-auto w-full max-[1100px]:max-w-2xl"
          />
        </div>
      </div>
    </section>
  );
}
