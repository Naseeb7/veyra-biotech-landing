const focus = "focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4";
const transition =
  "transition-[color,background-color,border-color,transform] duration-[var(--motion-standard)] ease-[var(--motion-ease)]";

export function Hero() {
  return (
    <section
      className="flex min-h-[calc(100svh-3.25rem)] items-stretch gap-[clamp(2rem,7vw,8rem)] py-[clamp(5rem,12vh,10rem)] pb-[clamp(3rem,7vh,6rem)] max-[900px]:gap-12 max-[900px]:py-20 max-[640px]:block max-[640px]:min-h-0 max-[640px]:py-20 max-[640px]:pb-8"
      aria-labelledby="hero-title"
    >
      <div className="relative z-[1] flex w-[min(56%,52rem)] flex-col justify-center pb-12 max-[900px]:w-[60%] max-[640px]:w-full max-[640px]:pb-0">
        <p className="mb-[clamp(1.5rem,4vw,3.5rem)] flex items-center gap-3 text-[0.6875rem] font-medium uppercase tracking-[0.14em] leading-[1.4] text-[var(--color-accent)] max-[640px]:mb-8">
          <span
            className="h-[0.375rem] w-[0.375rem] flex-none rounded-full bg-[var(--color-accent)] shadow-[0_0_0_0.2rem_var(--color-accent-soft)]"
            aria-hidden="true"
          />
          Cellular research / 01
        </p>

        <h1
          id="hero-title"
          className="m-0 max-w-[9.5ch] text-[clamp(4.25rem,9.5vw,10.5rem)] font-[450] leading-[0.88] tracking-[-0.09em] text-[var(--color-paper)] [text-wrap:balance] max-[640px]:max-w-[8.5ch] max-[640px]:text-[clamp(3.7rem,15.5vw,6rem)] max-[640px]:leading-[0.9]"
        >
          Engineering life
          <span className="block text-[var(--color-muted)]">at its smallest scale.</span>
        </h1>

        <div className="mt-[clamp(3rem,7vw,6rem)] flex items-end gap-[clamp(2rem,5vw,6rem)] pl-[clamp(0rem,8vw,9rem)] max-[900px]:mt-14 max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-8 max-[900px]:pl-0 max-[640px]:mt-12">
          <p className="m-0 max-w-[23rem] text-[clamp(1rem,1.35vw,1.2rem)] leading-[1.6] text-[var(--color-muted)] max-[640px]:max-w-[21rem]">
            Veyra investigates the living systems beneath the visible — bringing
            cellular research, precision therapeutics, and biological discovery
            into sharper focus.
          </p>

          <div className="flex flex-none flex-col items-stretch gap-[0.625rem] max-[900px]:flex-row max-[640px]:w-full max-[640px]:flex-col" aria-label="Hero actions">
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
        className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden border-l border-[var(--color-line)] bg-[linear-gradient(90deg,transparent_calc(50%_-_0.5px),var(--color-line)_50%,transparent_calc(50%_+_0.5px)),linear-gradient(0deg,transparent_calc(50%_-_0.5px),var(--color-line)_50%,transparent_calc(50%_+_0.5px))] before:absolute before:aspect-square before:w-[min(34vw,28rem)] before:rounded-full before:border before:border-[var(--color-line)] before:content-[''] after:absolute after:aspect-square after:w-[min(24vw,20rem)] after:rounded-full after:border after:border-[rgb(168_199_141_/_26%)] after:content-[''] max-[900px]:before:w-[min(30vw,16rem)] max-[900px]:after:w-[min(20vw,11rem)] max-[640px]:mt-[4.5rem] max-[640px]:min-h-64 max-[640px]:border-l-0 max-[640px]:border-t"
        aria-label="Cellular visual area reserved for the next stage"
      >
        <div className="absolute right-4 left-4 top-4 flex justify-between text-[0.625rem] uppercase tracking-[0.1em] leading-[1.4] text-[var(--color-subtle)] max-[640px]:right-0 max-[640px]:left-0">
          <span>System / 001</span>
          <span>Awaiting observation</span>
        </div>
        <div className="absolute h-px w-[0.35rem] bg-[rgb(168_199_141_/_30%)]" aria-hidden="true" />
        <div className="absolute h-[0.35rem] w-px bg-[rgb(168_199_141_/_30%)]" aria-hidden="true" />
        <div
          className="absolute aspect-square w-[min(42vw,35rem)] rounded-full border border-dashed border-[rgb(241_240_233_/_18%)] [transform:rotate(-28deg)_scaleY(0.43)] max-[900px]:w-[min(38vw,21rem)] max-[640px]:w-[17rem]"
          aria-hidden="true"
        />
        <div className="absolute right-4 bottom-4 left-4 flex justify-between text-[0.625rem] uppercase tracking-[0.1em] leading-[1.4] text-[var(--color-subtle)] max-[640px]:right-0 max-[640px]:left-0">
          <span>Biology, resolved</span>
          <span>Veyra / 2026</span>
        </div>
      </div>
    </section>
  );
}
