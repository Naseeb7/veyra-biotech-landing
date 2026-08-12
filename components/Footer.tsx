const footerLinks = [
  { label: "Approach", href: "#approach" },
  { label: "Research", href: "#research" },
  { label: "Capabilities", href: "#capabilities" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-8 md:py-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <a
            href="#top"
            className="text-sm font-medium tracking-tight text-foreground focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
          >
            Veyra
          </a>

          <p className="m-0 text-xs text-muted">
            © 2026 Veyra Biotechnologies.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm md:flex-row md:gap-8">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
