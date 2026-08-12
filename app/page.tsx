export default function Home() {
  return (
    <main className="foundation-shell">
      <header className="foundation-header">
        <p className="brand-mark">Veyra</p>
        <p className="eyebrow">Biotechnologies</p>
      </header>

      <section className="foundation-intro" aria-labelledby="foundation-title">
        <p className="eyebrow foundation-kicker">Foundation / 01</p>
        <h1 id="foundation-title" className="display-xl">
          Engineering life at its smallest scale.
        </h1>
        <p className="body-copy">
          A considered foundation for cellular research, precision therapeutics,
          and biological discovery.
        </p>
      </section>

      <footer className="foundation-footer">
        <span className="status-dot" aria-hidden="true" />
        <p className="supporting-copy">A new perspective on biological discovery.</p>
      </footer>
    </main>
  );
}
